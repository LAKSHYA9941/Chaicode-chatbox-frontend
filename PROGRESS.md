# Design system pass — working notes

Branch: `feat/reading-room-design-system`

## Part 0 — Read-only inventory (before any edit)

Theme / token sources:
- `src/app/globals.css` — Tailwind v4 `@theme` block (old cyan/slate tokens), radial-gradient `body`, `.glass` / `.glass-dark` gradient classes, keyframes.
- `src/app/layout.js` — Geist + Geist Mono via `next/font/google`, `<html class="dark">`, metadata title.
- No `tailwind.config.*`; Tailwind v4 alpha through `postcss.config.js`; `components.json` (`style: new-york`, `tsx: false`, `baseColor: neutral`).
- `src/components/ui/Button.jsx` uses shadcn names (`bg-primary`, `text-primary-foreground`, `ring-ring`) that are NOT defined in `globals.css` today — several buttons render unstyled.

Landing hero + feature cards:
- `src/app/page.js` — inline `HeroBackground` (grid, mouse-follow radial glow, cyan→purple blur) + inline `FeatureCard` (icon in gradient rounded square, glass card) + centered hero + gradient headline text.

Auth:
- `src/app/Login/page.js`, `src/app/Register/page.js` — use `AppShell` (beams + radial glows), `AuthForm` (glass card + radial glow + gradient button), `GoogleAuthButton` (gradient + shadow).

Chat message components:
- `src/components/dashboard/ChatMessage.jsx` — `ChatMessage` (user bubble vs bot bubble branches, coffee-cup avatar, cyan gradients), `TypingText`, `LoadingDots`, `LoadingMessage`.
- `src/components/dashboard/ChatArea.jsx`, `WelcomeScreen.jsx` (gsap floating icons + gradient headline), `ChatInput.jsx`, `Sidebar.jsx`, `Navbar.jsx`, `DashboardLayout.jsx`, `VoiceAgentPanel.jsx`.
- State/API: `src/hooks/useChat.js` (builds bot message + error message text).

Other old-language spots found:
- `src/components/layout/AppShell.jsx`, `src/components/aceternity/background-beams.jsx`, `src/components/aceternity/floating-navbar.jsx`.
- `src/app/Admin/page.js` (gradient metric cards, bars, chart), `src/app/Tests/page.js` (light bg-white/gray/blue-600 UI), `src/app/Voice/page.jsx`.
- `src/components/ui/FileUploader.jsx`, `card.jsx`, `Input.jsx`, `checkbox.jsx`.

Files that already violate one-component-per-file (before Part 4):
- `src/app/page.js` (`Home`, `HeroBackground`, `FeatureCard`)
- `src/app/Login/page.js` (`Login`, `LoginContent`), `src/app/Register/page.js` (`Register`, `RegisterContent`)
- `src/components/layout/AppShell.jsx` (`AppShell` + `Container`)
- `src/components/ui/Input.jsx` (`Input` + `FloatingInput`)
- `src/components/ui/card.jsx` (7 exports), `Button.jsx` (variants map + component), `checkbox.jsx`
- `src/components/dashboard/ChatMessage.jsx` (4 components), `WelcomeScreen.jsx` (one large animated component)
- `src/components/dashboard/Navbar.jsx` (component + `formatQuotaLabel`)
- `src/app/Admin/page.js` (11 functions/components in one file)
- `src/app/Tests/page.js` (one large page component)
- `src/components/aceternity/*` (dead/unused template leftovers)

Plan: one token file (`src/styles/tokens.css`) + one font config (`src/styles/fonts.js`), then apply per page; split components as noted in later parts.

## Part 1 — Design tokens + type
- New single token file `src/styles/tokens.css` (`@theme`): graphite surface `#17181a`, paper ink `#edeae2`, accents `#56755a` (moss) / `#b8925a` (brass), rule/input/ring and shadcn aliases (primary, secondary, card, muted, destructive, border, ring). Semantic names only.
- New font config `src/styles/fonts.js`: Fraunces (display serif), JetBrains Mono (labels/timestamps/tags), Geist kept for body UI. Loaded via `next/font/google` in `layout.js`; no external font script tags. KaTeX CSS imported in `layout.js`.
- `globals.css` rewritten: flat `body`, selection, answer typography (`.answer-prose`), removed radial gradients and `.glass` / `.glass-dark` / `.watermark` / `.example-card`. `--font-display` / `--font-mono` / colour tokens now drive everything.
- New `src/config/brand.js` holds the product name (used by landing, auth, navbar, metadata, footer) so a rename touches one file. New `src/components/brand/BrandMark.jsx` is an abstract ruled-page mark, no letter.
- `layout.js` drops `class="dark"` and old metadata; imports fonts + KaTeX CSS.

## Part 2 — Landing page
- `src/app/page.js` now only composes auth redirect + nav/hero/features/footer; old inline `HeroBackground` and `FeatureCard` deleted.
- New `LandingNav.jsx`, `LandingHero.jsx`, `LandingFeatures.jsx`, `LandingFooter.jsx` (one component per file).
- Hero is asymmetric (7/5 columns, left-aligned serif headline, solid moss second line, hairline rule column on the right), no grid, glow, gradient text or mouse-follow effect. Copy kept.
- Features are a numbered editorial grid (`01/02/03` in brass, hairline top rules, inline lucide icon without container, serif title) instead of glass cards with icon squares.

## Part 3 — Auth pages
- New `AuthLayout.jsx` (quiet two-column sign-in sheet: editorial aside + form), `LoginForm.jsx`, `RegisterForm.jsx`; `Login/page.js` and `Register/page.js` are now thin `GoogleOAuthProvider` wrappers (split per component).
- `AuthForm.jsx` restyled: no glass card/glow/gradient, left-aligned heading, underlined fields with mono labels, flat green submit button, single error line, mono "or" divider.
- `GoogleAuthButton.jsx` is now a quiet bordered outline button with the Google glyph, no gradient/shadow/hover lift. Still calls `useGoogleLogin` the same way.
- `Input.jsx` split: base `Input.jsx` + new `FloatingInput.jsx` (label above, error below); `CourseForm` import updated. `Button.jsx`, `checkbox.jsx`, `card.jsx` restyled on tokens (Button now actually paints: its shadcn token names exist now). `AppShell` split into `AppShell.jsx` + `Container.jsx`; decorative `BackgroundBeams` removed.

## Part 4 — Chat dashboard
- Added prompt-kit primitives, vendored JS port in `src/components/prompt-kit/`: `chat-container.jsx`, `message.jsx`, `markdown.jsx`, `code-block.jsx`, `prompt-input.jsx`. `prompt-input`/`message` trimmed to drop shadcn avatar/tooltip/radix deps. New deps: prompt-kit's own (react-markdown, remark-gfm, remark-breaks, marked, shiki, use-stick-to-bottom) + KaTeX wiring (`katex`, `remark-math`, `rehype-katex`).
- Message rendering split per component: `ChatArea.jsx` (prompt-kit `ChatContainerRoot/Content`), `MessageItem.jsx` (router), `UserMessage.jsx`, `AssistantMessage.jsx` (prompt-kit `Message` + `MessageContent markdown`), `CitationChip.jsx`, `LoadingMessage.jsx`, `ChatErrorState.jsx`, `NotInTextbookState.jsx`. Old `ChatMessage.jsx` (4 components in 1 file) deleted.
- `markdown.jsx` adds `remark-math` + `rehype-katex` (single `$…$` and `$$…$$` render; `throwOnError:false`). `code-block.jsx` uses shiki `vesper`. Answer typography lives in `.answer-prose` in `globals.css`.
- Citation chip: collapsed `<details>` under each answer, e.g. "Class 7 Science — Ch 3", expands to the top source excerpt. `src/lib/citation.js` builds it from `message.meta.sources` (chapter detected from answer/source text). Backend `controllers/askControllers.js` now passes `sources`, `gated`, `confidence` through from the brain response (small edit outside the frontend repo; needed for a real citation and the not-found state).
- `useChat.js`: bot message keeps `meta.sources/gated/confidence`; error message keeps only `meta.status/reason` (no more repeated "please try again" copy). `ChatErrorState` renders distinct states: 503 "Tutor unavailable", 429 "Daily limit reached", generic; `NotInTextbookState` renders gated answers in brass. Coffee-cup avatar replaced by `BrandMark`. `WelcomeScreen.jsx` rewritten without gsap icons/gradient headline, and example-question clicks are wired from `dashboard.jsx` → `DashboardLayout` → `ChatArea`.
- `ChatInput.jsx` now uses prompt-kit `PromptInput` + `PromptInputTextarea` + `PromptInputActions`; voice button and `5/10 left today` quota kept (quota plus `used today` in composer). `Sidebar.jsx`, `Navbar.jsx` restyled flat; active course = green left rule; helpers moved to `src/lib/quota.js`, `src/lib/displayName.js`. New `ui/textarea.jsx`.

## Part 5 — Consistency pass
- Admin `page.js`: removed gradient metric cards/bars/chart, glass panels and icon-in-circle; flat cards, moss/brass/destructive bars, mono labels, serif headings. `Admin/components/IngestionPanel.jsx`, `FileList.jsx`, `CourseForm.jsx` tokenized. `Tests/page.js` fully tokenized (was light `bg-white`/`blue-600` on a dark app; correct answers use brass). `Voice/page.jsx` tokenized. `FileUploader.jsx` tokenized. `VoiceAgentPanel.jsx` restyled (still unused — dead file, kept).
- Deleted dead `src/components/aceternity/background-beams.jsx` and `floating-navbar.jsx` (unused template decor with gradients).
- Grep for `bg-gradient|bg-clip-text|text-transparent|from-cyan|to-purple|cyan-|sky-|indigo-|purple-|fuchsia-|bg-white|text-white|gray-|blue-|emerald-|glass-dark|shadow-[` over `src` returns 0 matches. Remaining dark overlays use `bg-ink/5`.
- Flagged, not split: `Admin/page.js` still holds ~10 helper components/functions in one file; `Tests/page.js` is one large page component; `card.jsx`/prompt-kit registry files keep their standard multi-export shape by convention. `framer-motion` and `gsap` are now unused in `src` (left in package.json).
- Verified: `npm run build` passes; browser check against a mocked `/api/ask` (now deleted) showed landing, login, chat answer with KaTeX (4 rendered `.katex` nodes), list styling, citation chip, 503 state and not-found state. No console JS errors. Not checked: real brain/backend flow, Google sign-in, voice recording, Admin/Tests interactions.
