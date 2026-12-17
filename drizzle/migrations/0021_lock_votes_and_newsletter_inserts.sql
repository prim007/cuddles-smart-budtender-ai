DROP POLICY IF EXISTS "Users can delete own votes" ON public.review_votes;
DROP POLICY IF EXISTS "Users can create own votes" ON public.review_votes;
DROP POLICY IF EXISTS "Anyone can insert a newsletter subscriber" ON public.newsletter_subscribers;