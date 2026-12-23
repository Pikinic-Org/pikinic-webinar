# Pikinic Monthly Seminar site

Next.js App Router, Tailwind v4, one page. See `backlog.md` for what is left to do.

- **Each new edition:** change `app/lib/event.ts` (date, times, topics, programme, FAQ), and the short date in `app/components/Pass.tsx`.
- **Look:** taken from the seminar flyers, not from the pikinic.ng site. Colours are in `app/globals.css`. Inter is stored in `public/fonts`.
- **Design rules:** square corners, no pill shapes, no small labels above headings, sentence case, real facts only.
- **Hero:** `ReadyWord` changes mind, money, mission, then stops. `StartForm` takes the name and passes it to the full form.
- **Form:** `SeminarForm` is one short page: name, WhatsApp, email, role, consultation, consent. The API saves "Not asked" for the questions dropped in December 2026. Rules are in `app/schemas/seminar.ts`.
- **Registration API:** it belongs in the `Pikinic.ng` project and is not built yet. Set `NEXT_PUBLIC_REGISTRATION_API_URL` once it is. Without it, development shows a preview success screen and saves nothing; production shows an error rather than a false success.
- **Old code:** `app/api/register` and `app/schemas/register.ts` are from the July 2026 webinar. Remove them when the new API is live.
