CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
  SELECT (
    _user_id = auth.uid()
    OR COALESCE(auth.role() = 'service_role', false)
    OR current_user IN ('postgres','supabase_admin','service_role')
    OR EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin')
  ) AND EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

REVOKE EXECUTE ON FUNCTION public.log_audit_event(text,text,text,jsonb,text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.log_audit_event(text,text,text,jsonb,text,text) TO service_role;

CREATE OR REPLACE FUNCTION public.log_admin_audit_event(_action text, _target_type text DEFAULT NULL, _target_id text DEFAULT NULL, _metadata jsonb DEFAULT '{}'::jsonb, _user_agent text DEFAULT NULL)
 RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin'::app_role) THEN
    RAISE EXCEPTION 'Not authorized' USING ERRCODE = '42501';
  END IF;
  IF length(_action) > 100 OR length(COALESCE(_target_type,'')) > 100 OR length(COALESCE(_target_id,'')) > 200 THEN
    RAISE EXCEPTION 'Invalid audit event';
  END IF;
  RETURN public.log_audit_event(_action, _target_type, _target_id, _metadata, NULL, left(_user_agent, 300));
END $$;
REVOKE EXECUTE ON FUNCTION public.log_admin_audit_event(text,text,text,jsonb,text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.log_admin_audit_event(text,text,text,jsonb,text) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.enforce_article_rate_limit()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
BEGIN
  IF NOT public.check_article_rate_limit(NEW.author_email) THEN
    RAISE EXCEPTION 'Too many article submissions for this email. Please try again tomorrow.' USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS article_submissions_rate_limit ON public.article_submissions;
CREATE TRIGGER article_submissions_rate_limit BEFORE INSERT ON public.article_submissions FOR EACH ROW EXECUTE FUNCTION public.enforce_article_rate_limit();
DROP POLICY IF EXISTS "Rate limited article submissions" ON public.article_submissions;
REVOKE EXECUTE ON FUNCTION public.check_article_rate_limit(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.check_article_rate_limit(text) TO service_role;
REVOKE EXECUTE ON FUNCTION public.enforce_article_rate_limit() FROM PUBLIC, anon, authenticated;

DROP POLICY IF EXISTS "Recipient marks read" ON public.shared_items;
CREATE POLICY "Recipient marks read" ON public.shared_items FOR UPDATE TO authenticated
  USING (recipient_id = auth.uid() AND public.are_connected(sender_id, recipient_id))
  WITH CHECK (recipient_id = auth.uid() AND public.are_connected(sender_id, recipient_id));
DROP POLICY IF EXISTS "Recipient deletes" ON public.shared_items;
CREATE POLICY "Recipient deletes" ON public.shared_items FOR DELETE TO authenticated
  USING (recipient_id = auth.uid() AND public.are_connected(sender_id, recipient_id));

CREATE OR REPLACE FUNCTION public.protect_shared_item_content()
 RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public'
AS $$
BEGIN
  NEW.id := OLD.id; NEW.sender_id := OLD.sender_id; NEW.recipient_id := OLD.recipient_id;
  NEW.item_type := OLD.item_type; NEW.item_slug := OLD.item_slug; NEW.item_title := OLD.item_title;
  NEW.note := OLD.note; NEW.created_at := OLD.created_at;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS shared_items_protect_content ON public.shared_items;
CREATE TRIGGER shared_items_protect_content BEFORE UPDATE ON public.shared_items FOR EACH ROW EXECUTE FUNCTION public.protect_shared_item_content();