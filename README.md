# Dust Wave Microcinema

An independent, bilingual program and event editor for **dustwavemicrocinema.com**.

The public site includes upcoming events, individual event pages, an automatic archive, venue/parking information, and a private event-proposal inbox. Admins can create, edit, publish, cancel, remove, and restore events, upload artwork, and supply optional Spanish translations. Ticket buttons link to `shop.dustwave.xyz`; RSVP buttons link to an external HTTPS registration page. Calendar downloads use Albuquerque time and stable event IDs.

## Run locally

Requires Node.js 24 or newer.

```sh
git clone --recurse-submodules https://github.com/aindaco1/dust-wave-microcinema.git
cd dust-wave-microcinema
npm ci
npm run dev
```

Open **http://localhost:8793** and **http://localhost:8793/admin/**.
Use `alonso@dustwave.xyz` and select **Open local test sign-in**. Local development sends no email. Migrations import Writers Group once from its public Dust Wave page. No sample events are added. Restarting does not overwrite admin edits.

Local database and uploaded images persist under `.wrangler/local/`. To start a fresh local database with only the Writers Group import, move that directory aside and run `npm run dev`. The preview has no hot reload; restart `npm run dev` after source changes.

```sh
npm run check          # build plus domain, integration and platform-pin checks
npm run format:check   # source formatting
npm run deploy:check   # bundle for Cloudflare without deploying
```

## Architecture

One Cloudflare Worker renders HTML and serves the small API. D1 stores events, private proposals, hashed login tokens, sessions, and rate limits. A separate private R2 bucket stores uploaded WebP artwork. JavaScript is used for the admin and proposal forms; the program, navigation, event pages, archive, and calendar links work without it.

Shared code is pinned at `shared/dust-wave-platform` commit `a913553dd0f923fcb3e59f54833b23f4e3976ac1`:

- `@dustwave/site-shell` **0.11.0** provides social preview metadata and localized sharing on published event pages. Each occurrence shares its own public date URL. Calendar links and fallback sharing work without scripts.
- `@dustwave/worker-core` **0.27.0** provides branded sign-in emails, request bounds, security headers, cookies, origin checks, crypto, time-zone conversion, and Turnstile verification.
- `@dustwave/admin-shell` **0.30.0** provides the API client, unsaved-change lifecycle, and accessible confirmation dialog.
- `@dustwave/test-core` **0.9.0** provides immutable dependency verification in tests.

Microcinema owns its model, storage, admin allowlist, sessions, routes, and deployment. It does not read or mutate the existing Dust Wave Community or Writers Group database.

### Content rules

- English event title and description are required; empty Spanish fields fall back to English.
- Events use `America/Denver`; overnight events are supported. For a screening that ends after midnight, choose the following day as the end date. The editor flags skipped or repeated hours and takes you to the first date or time that needs fixing, including inside a rescheduled meeting.
- Events can repeat weekly or every other week. An optional **Repeat until** date is inclusive; blank means ongoing. Each meeting gets a separate listing in a rolling three-calendar-month window, a stable `/events/series-slug/YYYY-MM-DD` page, and a single-meeting `.ics` file. Past meetings remain in the archive.
- One series record and its individual date changes are stored in the existing event JSON. Dates are projected on each request, so the window fills without cron jobs, duplicated content, or writes on public requests. Cancelling or moving a meeting preserves its original date-based URL and calendar UID.
- Admins edit the series once and can cancel, reschedule, or reset individual meetings. The original first date and repeat pattern stay fixed after saving a series; end it and create another to change the pattern. Other series edits apply to the whole series. Sunday repeat times from 1–2:59 a.m. are excluded to avoid ambiguous daylight-saving transitions.
- Page addresses are fixed after the first save. Past events move to the archive after their end time.
- Removal hides an event and its calendar file. Restore returns it as a draft. Cancellation retains a public notice and an ICS cancellation status.
- A public proposal is private until an admin turns it into a draft and publishes it. Name/email never enter the public event model. New proposals queue one email notification to `info@dustwave.xyz`, with the submitter as Reply-To and a link to the private admin. No email is sent to the submitter and no mailing list subscription is created. Existing proposals are retained without sending retroactive notifications.
- Proposals accept an optional JPEG/PNG/WebP image up to 5 MB and 20 megapixels. As in the original Community form, the Images binding decodes it and creates a square WebP crop. It stays in private R2 storage, carries over to an admin-created draft, and becomes public only when the event is published. Submissions return a reference and unchanged retries do not create another proposal or email.
- Proposal and email intent save atomically in D1. Delivery runs after submission and every five minutes. Rate/quota rejections retry up to eight times; ambiguous sends are held for inspection instead of risking a duplicate. The admin shows waiting, sent, or attention-needed status. Local mode never delivers notifications.
- An optional information link supports destinations such as the existing Writers Group reading lineup and script submissions. English and Spanish links can differ.
- Descriptions are plain text with paragraphs. Film metadata, audience notes, and guest information can be written in the details/description fields.
- Uploads are limited to JPEG/PNG/WebP, converted in the browser to a maximum 1,600-pixel WebP, and bounded and signature-checked by the Worker. Draft uploads require an admin session to read; published event artwork is public.
- Calendar files follow RFC 5545 escaping, CRLF and UTF-8 byte-folding rules. Downloaded files are snapshots, not a subscribed calendar feed.

### Writers Group import

`migrations/0002_writers_group.sql` imports the free, open Writers Group, starting October 5, 2026, every other Monday from 7–9 p.m. It has no end date. The English and Spanish copy was adapted from the public [Writers Group page](https://dustwave.xyz/writers-group.html#readings). Reading lineups and submissions remain there; dates and content are managed independently in this admin after import. No sync or Community storage access is involved.

## Production setup

See [DEPLOYMENT.md](DEPLOYMENT.md). Production uses its own D1 database and private R2 bucket, with the custom domain and public Turnstile site key in `wrangler.jsonc`. The Turnstile secret is stored in Cloudflare. Running the build or local preview does not change production data or deploy the site.

Design references and asset notices are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Validation evidence is in [VALIDATION.md](VALIDATION.md).

Editable logo and illustration masters, PNG exports, and construction notes are in [artwork/](artwork/README.md).
