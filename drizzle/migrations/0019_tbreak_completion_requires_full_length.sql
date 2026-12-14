CREATE OR REPLACE FUNCTION public.protect_tolerance_break_dates()
 RETURNS trigger LANGUAGE plpgsql SET search_path TO 'public'
AS $function$
BEGIN
  IF TG_OP = 'INSERT' THEN
    NEW.start_date := now();
    NEW.created_at := now();
    NEW.status := CASE WHEN NEW.status = 'completed' THEN 'active' ELSE COALESCE(NEW.status, 'active') END;
  ELSE
    NEW.start_date := OLD.start_date;
    NEW.created_at := OLD.created_at;
    NEW.target_days := OLD.target_days;
    IF NEW.status = 'completed' AND OLD.status IS DISTINCT FROM 'completed'
       AND now() < OLD.start_date + make_interval(days => OLD.target_days) THEN
      RAISE EXCEPTION 'This break cannot be completed before its full length has passed';
    END IF;
    IF OLD.status = 'completed' AND NEW.status IS DISTINCT FROM 'completed' THEN
      RAISE EXCEPTION 'A completed break cannot be reopened';
    END IF;
  END IF;
  IF NEW.target_days IS NULL OR NEW.target_days < 1 OR NEW.target_days > 365 THEN
    RAISE EXCEPTION 'Target days must be between 1 and 365';
  END IF;
  RETURN NEW;
END $function$;