-- Fix 42501 "permission denied for function is_admin" for anonymous (incognito / public) visitors.
-- Public SELECT RLS policies evaluate (published = true or public.is_admin()), so anon must have EXECUTE on is_admin().

grant execute on function public.is_admin() to anon, authenticated;
