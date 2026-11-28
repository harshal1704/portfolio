# Personal Developer Portfolio

A responsive personal portfolio website showcasing my technical skills, projects, educational background, and software development journey. Built with a separate frontend and serverless backend architecture.

## Live Website

🌐 [Visit Portfolio](https://harshal1704.github.io/portfolio/)

## Features

- Responsive design for desktop, tablet, and mobile.
- Interactive navigation and scroll animations.
- Personal introduction and technical skills showcase.
- Project showcase.
- Functional contact form with direct email delivery.
- Cloudflare Turnstile CAPTCHA integration.
- Server-side input validation and secure API key management.
- Automated deployment using GitHub Actions.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactivity and API integration |
| Node.js | Backend runtime |
| Resend API | Email delivery |
| Cloudflare Turnstile | Bot and spam protection |
| Vercel | Serverless backend hosting |
| GitHub Pages | Frontend hosting |
| GitHub Actions | Automated deployment |
| Git & GitHub | Version control |

## System Architecture

Website Visitor → Frontend → Cloudflare Turnstile → Vercel Contact API → Resend API → Email Inbox

## Project Structure

```
ChosenOne/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── Images and assets
├── portfolio-backend/
│   ├── api/
│   │   └── contact.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
├── .gitignore
└── README.md
```

The backend directory is maintained separately from the public frontend repository.

## Security

- API keys stored securely using Vercel environment variables.
- Server-side CAPTCHA token verification.
- Email and form input validation.
- CORS configuration.
- Restricted request methods.
- Sensitive files excluded from version control.

## Run Locally

Clone the frontend repository:

```bash
git clone https://github.com/harshal1704/portfolio.git
cd portfolio
```

Open `frontend/index.html` using VS Code Live Server.

The contact form communicates with the separately hosted Vercel backend.

## Deployment

The frontend is deployed through GitHub Pages using GitHub Actions. The backend is hosted independently on Vercel as a serverless API.

## Future Improvements

- API rate limiting.
- Dark and light theme switching.
- Improved accessibility.
- Performance optimization.
- Additional project showcases.

## Author

**Harshal Meshram**

Aspiring Software Developer | Industrial IoT Engineering Student

- GitHub: [harshal1704](https://github.com/harshal1704)
- Email: harshalm612@gmail.com

---

Built with curiosity, creativity, and a passion for software development.