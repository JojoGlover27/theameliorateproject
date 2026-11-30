DROP POLICY IF EXISTS "Threat snapshots are public to read" ON public.threat_snapshots;
REVOKE SELECT ON public.threat_snapshots FROM anon;
GRANT SELECT ON public.threat_snapshots TO authenticated;
GRANT ALL ON public.threat_snapshots TO service_role;
CREATE POLICY "Admins view threat snapshots" ON public.threat_snapshots FOR SELECT TO authenticated USING ((select private.has_role((select auth.uid()), 'admin'::app_role)));