CREATE TABLE public.course_bookings (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 checkout_session_id text NOT NULL UNIQUE,
 environment text NOT NULL CHECK (environment IN ('sandbox', 'live')),
 course_id text NOT NULL CHECK (course_id IN ('bopt', 'implant-startup')),
 course_title text NOT NULL,
 amount_paid integer NOT NULL CHECK (amount_paid >= 0),
 currency text NOT NULL DEFAULT 'gbp',
 customer_email text,
 customer_name text,
 gdc_number text,
 status text NOT NULL CHECK (status IN ('pending', 'confirmed', 'failed')),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.course_bookings TO service_role;
ALTER TABLE public.course_bookings ENABLE ROW LEVEL SECURITY;