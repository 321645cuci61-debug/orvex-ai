# ORVEX AI — Cloudflare Pages + Functions

This project keeps the supplied ORVEX v4 design and adds a server-side AI chat endpoint.

## Deploy
1. Create a new, private GitHub repository for ORVEX and upload these files, keeping `index.html` and the `functions/` folder at the repository root.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and select the repository.
3. Use no build command and set the build output directory to `.` (the repository root).
4. In the Pages project, open **Settings → Variables and Secrets** and add a secret named `OPENAI_API_KEY`. Paste the API key there, not into `index.html` or GitHub.
5. Redeploy the project. Open the site and send a test message.

## Important
- The API key is read only by the Pages Function at `functions/api/chat.js`.
- API usage is billed separately from a ChatGPT subscription. Set a small budget/usage alert in the API provider dashboard before testing.
- Do not publish the endpoint widely until rate limiting / abuse protection (for example Cloudflare Turnstile and/or a rate-limit rule) is configured.
- The attachment picker and microphone UI remain as in the supplied prototype; file analysis and audio upload are not implemented in this first connection.
- Premium checkout, user accounts, and persistent server-side chat history are not implemented.
