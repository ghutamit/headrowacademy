ALTER TABLE public.course_bookings DROP CONSTRAINT course_bookings_course_id_check;
-- Backfill while unconstrained, so existing rows satisfy the constraint added below.
UPDATE public.course_bookings SET course_id = 'implant-ignite' WHERE course_id = 'implant-startup';
-- 'implant-startup' is the retired course address, kept accepted only so the already-published build can still record a booking until it is republished.
ALTER TABLE public.course_bookings ADD CONSTRAINT course_bookings_course_id_check CHECK (course_id IN ('bopt', 'implant-ignite', 'guided-unlocked', 'implant-startup'));