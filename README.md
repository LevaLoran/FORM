<div align="center">
  <img src="https://raw.githubusercontent.com/LevaLoran/FORM/main/icon-512.png" width="100" alt="FORM logo" />
  <h1>F O R M.</h1>
  <p><b>S H A P E &nbsp; Y O U R S E L F</b></p>
  <p>Your life. Your quests. Your progress.</p>
  <p>A minimal task tracker that makes everyday progress feel like an RPG.</p>
  <a href="https://levaloran.github.io/FORM/"><img alt="Launch FORM" src="https://img.shields.io/badge/LAUNCH-FORM-8B5CF6?style=for-the-badge" /></a>
  <br/><br/>
  <a href="https://github.com/LevaLoran/FORM/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/LevaLoran/FORM?style=flat-square&color=8B5CF6" /></a>
  <img alt="PWA" src="https://img.shields.io/badge/PWA-installable-8B5CF6?style=flat-square" />
  <img alt="Languages" src="https://img.shields.io/badge/languages-12-8B5CF6?style=flat-square" />
  <a href="https://github.com/LevaLoran/FORM/commits/main"><img alt="Last commit" src="https://img.shields.io/github/last-commit/LevaLoran/FORM?style=flat-square&color=8B5CF6" /></a>
  <br/><br/>
  <a href="README.ru.md">Русский</a> · <a href="README.uk.md">Українська</a> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <a href="README.zh.md">中文</a> · <a href="README.ja.md">日本語</a>
</div>

---

## 01 / What is FORM?

FORM is an independent project built around a simple idea: everyday progress should feel rewarding.

Create quests, earn XP, unlock skills, and build your own character through the things you do in real life. No complicated setup. Just you, your goals, and your progress.

## 02 / Features

| | |
| :--- | :--- |
| **Daily quests** — Create one-off or recurring tasks and track your progress. | **XP & ranks** — Earn experience and progress through 11 ranks. |
| **Skill tree** — Develop six skill branches, each with four tiers and six levels. | **Achievements** — Unlock awards and build streaks. |
| **Activity tracking** — Explore your calendar, history, reports and activity heatmap. | **Shared quests** — Complete tasks with friends and split XP rewards. |
| **Your profile** — Personalize your avatar, banner, frame, bio and pinned awards. | **Cloud sync** — Keep progress across devices, with offline support and backups. |
| **Formik** — Get local recommendations based on your activity. | **Make it yours** — Light and dark themes, reduced motion and 12 languages. |

## 03 / Meet Formik

Formik is a small companion that helps you find your next step. It offers preset questions, task ideas, and progress-based recommendations — without a chatbot, external AI service, or API keys.

[Read more about Formik](FORMIK_1.1.1.md)

## 04 / What's new — FORM 2027

- A seasonal profile frame.
- Refined Development Balance.

[View the full changelog](CHANGELOG.md)

## 05 / Get started

1. [Open FORM](https://levaloran.github.io/FORM/).
2. Choose your language and sign in with GitHub or email.
3. Create your first task and start earning XP.

FORM is a progressive web app (PWA). Use it in your browser or install it on your device through your browser's install or Add to Home Screen option.

## 06 / How progress works

| Mechanic | Details |
| :--- | :--- |
| XP | 5 XP per completed task |
| Daily limit | 10 tasks |
| Ranks | 11 ranks, from Novice to Legend |
| Skills | Points earned in the task's skill branch |
| Streaks | Consecutive days with at least one completed task |
| Awards | Remain unlocked after undo or XP reset |

Same-day completions can be undone to roll back XP and skill points. Progress can be exported and imported as JSON. Profile privacy controls cover public profiles, invitations and shared-task visibility.

## 07 / For developers

**Stack:** HTML · CSS · JavaScript · Supabase · GitHub Pages · Service Worker

<details>
<summary><b>Run locally</b></summary>

```bash
git clone https://github.com/LevaLoran/FORM.git
cd FORM
python -m http.server 8000
```

Open `http://localhost:8000`. The service worker and `crypto.randomUUID` require HTTPS or localhost. No build step or npm dependencies are required.

</details>

<details>
<summary><b>Configure Supabase</b></summary>

1. Create a Supabase project and run `supabase/setup.sql` in its SQL Editor.
2. Configure Authentication Site URL and Redirect URLs for the deployed site and localhost.
3. Enable Email and optionally GitHub authentication.
4. Configure public `SUPABASE_URL` and `SUPABASE_ANON_KEY` repository variables or `config.js`.
5. Configure custom SMTP for production email delivery.

Never commit a service-role key or OAuth client secret. Cloud access is governed by database RLS policies; review the setup before deploying for real users.

</details>

<details>
<summary><b>Project structure</b></summary>

| File | Purpose |
| --- | --- |
| `index.html`, `style.css` | Interface and themes |
| `app.js`, `extras.js` | Tasks, ranks, skills and activity |
| `settings.js`, `ui.js`, `ui.css` | Settings and UI |
| `social.js`, `social.css` | Friends, profiles and privacy |
| `shared-tasks.js`, `shared-tasks.css` | Shared quests |
| `auth.js`, `sync.js`, `upload.js` | Authentication, sync and uploads |
| `i18n.js`, `lang-data.js` | Translations |
| `config.js`, `supabase/setup.sql` | Cloud configuration and database |
| `sw.js` | Offline cache |

When modifying cached assets, bump `CACHE` in `sw.js`. New UI strings should be added to all language dictionaries. The translation fallback chain is selected language → English → Russian.

</details>

## 08 / Feedback & support

FORM is an independent project. Feedback, ideas and bug reports are always welcome.

- [Report a bug or suggest a feature](https://github.com/LevaLoran/FORM/issues)
- [Follow development on Telegram](https://t.me/LevLoran)
- [View the changelog](CHANGELOG.md)

If you enjoy FORM, consider leaving a star on GitHub.

## License

No license has been declared yet. Contact the maintainer before redistributing the code.

---

<div align="center">
  <b>FORM. — SHAPE YOURSELF</b><br/>
  <sub>Made by <a href="https://github.com/LevaLoran">Loran</a>.</sub>
</div>
