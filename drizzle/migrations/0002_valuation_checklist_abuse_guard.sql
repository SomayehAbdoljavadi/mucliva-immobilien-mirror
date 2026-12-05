CREATE TABLE public.valuation_checklist_guards (key text PRIMARY KEY, attempts integer NOT NULL DEFAULT 1, expires_at timestamptz NOT NULL);
GRANT ALL ON public.valuation_checklist_guards TO service_role;
ALTER TABLE public.valuation_checklist_guards ENABLE ROW LEVEL SECURITY;
CREATE INDEX valuation_checklist_guards_expiry_idx ON public.valuation_checklist_guards(expires_at);
CREATE FUNCTION public.claim_valuation_checklist(p_network text, p_nonce text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE accepted text;
BEGIN
  IF length(p_network) <> 64 OR length(p_nonce) <> 64 THEN RETURN false; END IF;
  DELETE FROM public.valuation_checklist_guards WHERE expires_at < now();
  INSERT INTO public.valuation_checklist_guards(key, attempts, expires_at) VALUES ('network:' || p_network, 1, now() + interval '1 hour')
  ON CONFLICT (key) DO UPDATE SET attempts = valuation_checklist_guards.attempts + 1 WHERE valuation_checklist_guards.attempts < 3 RETURNING key INTO accepted;
  IF accepted IS NULL THEN RETURN false; END IF;
  INSERT INTO public.valuation_checklist_guards(key, attempts, expires_at) VALUES ('nonce:' || p_nonce, 1, now() + interval '1 hour') ON CONFLICT (key) DO NOTHING RETURNING key INTO accepted;
  RETURN accepted IS NOT NULL;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.claim_valuation_checklist(text,text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.claim_valuation_checklist(text,text) TO service_role;