# Google login configuration (V21)

This is OAuth 2.0 authorization code + PKCE, using a server-side code exchange and direct Google OpenID UserInfo request. The browser does not supply a Google user identifier. Only a keyed hash of the provider's stable subject is stored; no email, profile photo, access token or refresh token is persisted. Google-only accounts have pseudonymous handles and are not silently merged by email with existing password accounts. Deletion requires confirming the same Google account. Keep the private rate.key with database backups, as the Google identity hash uses it.

## Google Cloud Console
- Create a dedicated Web application OAuth client in the Bizdavar Cloud project, with consent screen, authorized domain, homepage and privacy policy.
- Authorized redirect URI: https://bizdavar.com/games/spy/google-login.php (unchanged after the move; .htaccess forwards it to play.bizdavar.com)
- Scope: openid. Do not use the existing PageSpeed API key for authentication.
- On the server create /home/bizdavar/.raz-data/google-oauth.json as bizdavar, mode 0600, containing JSON fields client_id and client_secret. Do not commit this file or share the secret in chat. Prefer restricted access to the WHM terminal. PHP cURL must be enabled.
- Run the updated CLI installer as bizdavar before publishing (creates play_google table). The feature stays disabled when configuration is absent or invalid. Test the actual Google consent flow, returning to each locale, account creation, login, account switching, and reauthenticated deletion before public activation.
- Update the privacy notice for provider-based authentication and obtain any required consent-screen verification.
- Google config is independent from the PageSpeed backend key. Do not rotate the rate.key casually.

Geo locale: first visit uses Cloudflare country hint and browser language if unavailable; a manual choice takes priority thereafter. No exact location or raw IP is saved by locale.php. Country inference is approximate (VPNs/proxies may affect it), and canonical locale pages remain reachable.
