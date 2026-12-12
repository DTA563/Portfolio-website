# David Abe — Developer Portfolio

**Live site:** [davidabe.dev](https://www.davidabe.dev)

An interactive developer portfolio styled like a VS Code / GitHub Dark IDE, featuring a file explorer, multi-tab navigation, an interactive terminal, editor theme/typography settings, and a serverless contact form.

![David Abe Portfolio Screenshot](docs/screenshot.png)

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Lucide React
- **Backend / API:** Vercel Serverless Functions (`api/contact.js`)
- **Email Delivery:** Resend (`hello@davidabe.dev`)
- **Telemetry:** Vercel Analytics & Speed Insights

## Features

- **IDE Layout & Navigation:** Desktop sidebar + tab bar (`TabBar`) and responsive mobile header + slide-in drawer (`MobileDrawer`), with `/projects` and `/archive` collapsible folders.
- **URL Hash Deep-Linking:** Direct links per view (`#readme`, `#vero`, `#abode`, `#revertii`, `#nextech`, `#meridian`, `#experience`, `#contact`, `#settings`) with browser Back/Forward support.
- **Interactive Terminal:** Supports `help`, `projects`, `skills`, `experience`, `education`, `open <file>`, `theme <name>`, `ls`, `whoami`, `ArrowUp`/`ArrowDown` command history, `Tab` autocomplete, and `Ctrl+\`` toggle.
- **Editor Settings:** Live theme switching (`GitHub Dark`, `Dracula`, `Monokai`, `One Dark`), 3 font-size scales, and word-wrap toggle persisted in `localStorage`.
- **Contact Form:** Honeypot bot protection, server-side validation, HTML escaping, and Resend email delivery.

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

For the serverless contact endpoint (`api/contact.js`), set `RESEND_API_KEY` in your local `.env` / `.env.local` (gitignored) or in your Vercel project environment variables.

## License

This project is licensed under the [MIT License](LICENSE).
