# TECHINS v9 — final integration pass (photos + Google contact backend only)
- public/images/: the six supplied photos copied in unmodified under the exact stable filenames; unused duplicate resins-founder-award.jpg removed.
- src/lib/data.ts: RESINS photo path now /images/resins-research-award.jpg (it pointed at a different file).
- src/pages/ContactPage.tsx: submission now works cross-origin with Google Apps Script (JSON as text/plain = no CORS preflight,
  base64 attachment, reply is read before the success state is shown; failures show an error and keep the form usable).
- .env.example: VITE_CONTACT_ENDPOINT documented. backend/Code.gs unchanged (already complete); IDs live only there.
- No other files or visuals changed.
