# FORM — privacy/security release checklist (30 November 2026)
**Not release-ready.** Draft branch; no production DB changes. Do not merge until blockers below are closed.

## Verified baseline
- FORM managed Supabase primary region eu-west-2 (UK); no Russian region in hosted Supabase list.
- RLS enabled on all 16 public tables; this alone does not establish access isolation.
- Advisor reported 42 authenticated SECURITY DEFINER functions; check per-function authorization, grants, search_path and anon access; 6 tables have RLS but no policies (not necessarily a flaw). Audit owner/admin RPC, get_profile, shared tasks, backups, storage visibility, music and invite endpoints.
- Existing app authenticates email/password and GitHub, loads Supabase JS from jsDelivr, starts sync and social after enter(); offline session fallback and PWA cached versions need testing.

## Release blockers
1. Confirm real operator and contact; legal representative where needed; confirm allowed audience age and legal basis per purpose. Review special-category/free-text handling; no public profiles by default, avoid unnecessary data. Obtain legal review.
2. Pause new collection/cloud processing for affected users until lawful configuration established; plan service notice and rights/export route. Do not delete/lose accounts or backups blindly.
3. Select Russian host with verified physical location and processor terms. Deploy self-hosted Supabase (Auth, Postgres, Storage, Realtime), restricted admin ports, TLS, local SMTP, locally hosted JS/assets, backups/logs in Russia. No paid purchase or contract before owner approval. Do not move production until staging tested; encrypted and access-restricted migration, verify account IDs, hash compatibility, RLS/grants, tasks, files, sessions, counts/checksums; disable or separately review GitHub OAuth/music/third-party calls; rotate keys as needed, revoke old sessions, update PWA clients, prevent legacy access. Check lawful disposition of old UK database and backups, document destruction/retention.
4. Fill and review separate policy/consent drafts; version immutable texts and translations. Before collection show documents and unchecked opt-in where consent is the basis. For existing accounts request new consent when required. Provide refusal and rights access. Client gating is not security: enforce consent/eligibility server-side on applicable endpoints without blocking rights requests. Confirm registration consent evidence before activation; no fake or backdated records.
5. File operator notification under 152-FZ art.22 (unless documented exception); separate art.12 notification if applicable before cross-border transfer; verify register entry and keep actual facts updated. Review notification requirements with operator/representative.
6. Implement verified account deletion/export/withdrawal workflow for Auth, user_data, backups, social data, files and sessions; retain only where legally required; document retention schedules and incident response incl. RKN notifications. Audit third-party processors and contracts, run two-account adversarial tests, verify deletion and backups restore. Consider GDPR separately if service targets EU.
7. Test on staging with synthetic data only. Do not deploy to public until legal facts, localization, security and rights workflows are verified.

## Sources
- https://www.consultant.ru/document/cons_doc_LAW_61801/
- https://pd.rkn.gov.ru/
- https://supabase.com/docs/guides/platform/regions
- https://supabase.com/docs/guides/self-hosting
