# ChatUnderwear
A dark cyberpunk AI chat starter built with Next.js and the OpenAI Responses API.

## Requirements
- Node.js 20.9+ and npm
- An OpenAI API key for live AI replies. API billing is separate from ChatGPT.

## Run locally
1. Extract this project and open a terminal in the `chatunderwear` folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your key to `.env.local` as `OPENAI_API_KEY=...`. Keep it private; never paste it into frontend code or commit it.
5. Optional: set `OPENAI_MODEL=gpt-4.1-mini`.
6. Run `npm run dev` and open http://localhost:3000.

Without a key, the interface runs in demo mode. Demo mode does not call an AI model.

## iPhone
Deploy the app to an HTTPS host, open its URL in Safari on iPhone, tap Share, then Add to Home Screen. This starter is a PWA-style web app; a native App Store app would require a separate iOS wrapper and Apple developer publishing steps.

## Deploy
Deploy to a Next.js-compatible host. Add `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in the host's server-side environment variables. Do not expose the key with a `NEXT_PUBLIC_` prefix. Configure provider-side usage limits and monitor spend before sharing the app publicly.

## Notes
- Chat history is stored in the browser's localStorage on that device.
- This starter has no accounts or cloud-synced history yet.
- Add authentication, rate limiting, abuse protection, and database storage before public launch.
