# &lt;mehulm/&gt; · Mehul More's Portfolio

> I find the bugs before your users do.

Personal portfolio of **Mehul More**, software engineer at Bug0. Built with React, styled from scratch, and themed around coffee, sleep and passing tests.

**🔗 Live:** https://mehulmore.netlify.app

---

## ✨ Highlights

- **Yellow Split design.** A bold, minimal layout with a yellow hero panel, an arch-framed photo and a moving tech band.
- **Coffee ↔ Sleep theme toggle.** Light mode is "Coffee mode" (a steaming cup), dark mode is "Sleep mode" (a moon with floating z's). The choice is saved and applied before the page paints, so there's no flash.
- **Live Mumbai clock.** The status badge shows local time in India and what I'm "probably" doing at that hour.
- **Research paper.** *Proactive Crowd Prediction and Anomaly Detection using YOLOv8*, accepted at ICT4SD 2026. Tabbed summary, a one-click citation and the conference certificate.
- **GitHub activity.** A live contribution graph plus repo, follower and language stats from the GitHub API, cached for an hour.
- **Contact form.** Sends through Web3Forms, or falls back to a pre-filled email when no key is set.
- **Small extras.** Open the browser console for a message, and watch the toasts when you switch themes or copy the citation.
- **Accessible and responsive.** Keyboard focus styles, a skip link, ARIA on tabs and the menu, reduced-motion support, and layouts for desktop, tablet and phone.

## 🧩 Sections

Hero → Tech band → About → Tech stack → Experience & education → Projects & GitHub activity → Research paper → Contact

## 🛠 Tech stack

| Area | Tools |
|---|---|
| Framework | React 19 (Create React App) |
| Styling | Hand-written CSS with custom properties, no UI framework |
| Fonts & icons | Sora, Fira Code, Bootstrap Icons |
| Animation | AOS (scroll reveals) and CSS keyframes |
| Data | GitHub REST API, Web3Forms |
| Hosting | Netlify (builds automatically on every push to `main`) |

## 🚀 Run locally

Requires Node.js 18 or newer.

```bash
git clone https://github.com/mehulm30/my-portfolio.git
cd my-portfolio
npm install
npm start          # http://localhost:3000
```

Production build:

```bash
npm run build      # output in build/
```

## ✏️ Updating the content

Almost everything lives in one file, so the components rarely need touching.

| What | Where |
|---|---|
| Links, experience, education, projects, skills, paper details | `src/data/profile.js` |
| Email address | `src/data/contact.js` |
| Profile photo (4:5) | `public/images/profile.jpg` |
| Project banners | `public/images/projects/` |
| Resume | `public/resume/Mehul_More_Resume.pdf` |
| Paper and certificate | `public/research/` |
| Colours, spacing, layout | `src/style.css` (theme variables at the top) |

Missing images show a labelled placeholder until the file is added.

**Contact form:** get a free access key from [web3forms.com](https://web3forms.com) and paste it into `CONTACT_FORM_KEY` in `src/data/profile.js`.

## 📁 Project structure

```
public/
  images/            photo and project banners
  research/          paper PDF and certificate
  resume/            resume PDF
  index.html         fonts, meta tags, theme bootstrap script
src/
  components/        one component per section (Hero, About, Skills, ...)
  data/              profile.js (content), contact.js (contact details)
  consoleGreeting.js message for anyone who opens DevTools
  style.css          all styles and both themes
  App.jsx            layout, theme state, toasts
```

## 📬 Contact

- LinkedIn: [linkedin.com/in/mehulm30](https://www.linkedin.com/in/mehulm30/)
- GitHub: [github.com/mehulm30](https://github.com/mehulm30)
- Or use the contact form on the [live site](https://mehulmore.netlify.app).

---

Built with React and a concerning amount of coffee. ☕
