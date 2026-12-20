# Historical secret findings review

- `d22bb68f07163eebea157b8f27c4c93edfd02bc8:scripts/gen-tool-pages.js:linkedin-client-id:209`: inspected the exact historical source line. It contains six named UTM presets (Instagram, Google, email, WhatsApp, Telegram, LinkedIn) and i18n label names. No client ID or credential. Only this exact fingerprint is excluded.
- Google PageSpeed credential: found in historical client-side code and currently deployed frontend. Provider project and restriction metadata confirmed by owner. Replacement backend is under review; original credential remains unresolved until provider revocation is confirmed.
- Repleo widget public embed token: source explicitly embeds it on public pages. Vendor public website describes installing widget code, but token capabilities and domain restriction have not yet been independently confirmed by the owner/provider. Finding remains blocking pending verification.

No exclusion of active credentials, rules, files or history ranges. The security workflow still requires the full-history redacted scanner to pass.
