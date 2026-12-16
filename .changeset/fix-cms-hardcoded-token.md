---
'@hashicorp/platform-cms': minor
'@hashicorp/platform-cli': patch
---

fix: remove the hardcoded DatoCMS token fallback. `HASHI_DATO_TOKEN` (set by the `dato.token` option of `@hashicorp/platform-nextjs-plugin`) must now be provided; without it no `Authorization` header is sent. The `graphiql` CLI command exits with a clear message when the token is missing.
