/*
# Fix update_updated_at_column search_path

## Summary
Sets an explicit search_path on the update_updated_at_column function to prevent
search_path injection attacks. The Supabase database linter flagged this as
"Function Search Path Mutable".

## Security Changes
- Uses CREATE OR REPLACE FUNCTION with `SET search_path = public, pg_temp` clause.
  This modifies the function in-place without dropping it, so all dependent triggers
  continue to work.
- The function behavior is unchanged — it still sets NEW.updated_at = now().
*/

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
