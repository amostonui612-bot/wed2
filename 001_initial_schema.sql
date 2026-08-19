-- ============================================
-- INVEST FEST DATABASE SETUP
-- ============================================

CREATE TABLE IF NOT EXISTS public.vendor_applications (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  business_name text NOT NULL,
  first_name text NOT NULL,
  last_name text NOT NULL,
  mobile text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  website text NOT NULL,
  social_handles text,
  first_year text,
  primary_items text,
  industry_category text NOT NULL,
  years_in_business text NOT NULL,
  ethnicity text,
  booth_zone text NOT NULL DEFAULT 'Yellow Zone',
  terms_accepted boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  admin_notes text,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_vendor_applications_email ON public.vendor_applications(email);
CREATE INDEX IF NOT EXISTS idx_vendor_applications_status ON public.vendor_applications(status);
CREATE INDEX IF NOT EXISTS idx_vendor_applications_created_at ON public.vendor_applications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_vendor_applications_business_name ON public.vendor_applications(business_name);

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email text NOT NULL UNIQUE,
  full_name text,
  is_admin boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

ALTER TABLE public.vendor_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can insert vendor applications" ON public.vendor_applications;
CREATE POLICY "Anyone can insert vendor applications"
ON public.vendor_applications
FOR INSERT
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can read application status by email" ON public.vendor_applications;
CREATE POLICY "Anyone can read application status by email"
ON public.vendor_applications
FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Admins can read all applications" ON public.vendor_applications;
CREATE POLICY "Admins can read all applications"
ON public.vendor_applications
FOR SELECT
USING (auth.uid() IN (SELECT id FROM public.profiles WHERE is_admin = true));

DROP POLICY IF EXISTS "Admins can update applications" ON public.vendor_applications;
CREATE POLICY "Admins can update applications"
ON public.vendor_applications
FOR UPDATE
USING (auth.uid() IN (SELECT id FROM public.profiles WHERE is_admin = true))
WITH CHECK (auth.uid() IN (SELECT id FROM public.profiles WHERE is_admin = true));

DROP POLICY IF EXISTS "Admins can delete applications" ON public.vendor_applications;
CREATE POLICY "Admins can delete applications"
ON public.vendor_applications
FOR DELETE
USING (auth.uid() IN (SELECT id FROM public.profiles WHERE is_admin = true));

DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
CREATE POLICY "Users can read own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Admins can read all profiles" ON public.profiles;
CREATE POLICY "Admins can read all profiles"
ON public.profiles
FOR SELECT
USING (auth.uid() IN (SELECT id FROM public.profiles WHERE is_admin = true));

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_vendor_applications_updated_at ON public.vendor_applications;
CREATE TRIGGER update_vendor_applications_updated_at
    BEFORE UPDATE ON public.vendor_applications
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
