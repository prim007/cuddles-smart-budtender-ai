CREATE OR REPLACE FUNCTION public.enforce_single_tenant_trial()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF public.has_role(auth.uid(), 'admin'::app_role) OR COALESCE(auth.role() = 'service_role', false) THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    IF EXISTS (SELECT 1 FROM public.tenants WHERE user_id = auth.uid()) THEN
      RAISE EXCEPTION 'This account already has a registered shop';
    END IF;
    NEW.created_at := now();
  ELSIF NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'Signup date cannot be changed';
  END IF;
  RETURN NEW;
END; $$;
REVOKE EXECUTE ON FUNCTION public.enforce_single_tenant_trial() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER trg_enforce_single_tenant_trial
BEFORE INSERT OR UPDATE ON public.tenants
FOR EACH ROW EXECUTE FUNCTION public.enforce_single_tenant_trial();