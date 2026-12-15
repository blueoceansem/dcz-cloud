CREATE TABLE public.lead_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  whatsapp text NOT NULL,
  company text NOT NULL,
  system_stage text NOT NULL,
  has_cnpj text NOT NULL,
  investment_range text NOT NULL,
  flagged_as_bot boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX lead_submissions_created_at_idx ON public.lead_submissions (created_at DESC);
GRANT ALL ON public.lead_submissions TO service_role;
ALTER TABLE public.lead_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role manages lead submissions" ON public.lead_submissions FOR ALL TO service_role USING (true) WITH CHECK (true);