DROP POLICY IF EXISTS "Knowledge is publicly readable" ON public.knowledge_documents;

CREATE POLICY "Admins can read knowledge"
  ON public.knowledge_documents
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

REVOKE SELECT ON public.knowledge_documents FROM anon;