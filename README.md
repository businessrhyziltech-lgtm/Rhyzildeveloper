# RHYZIL.DEV — Personal Portfolio

A responsive, single-page portfolio website for **Rhyzil Angelo Pabadora Jimenez**, a web developer and BS Information Technology student. The site presents services, technical skills, certifications, projects, learning notes, pricing information, FAQs, and contact options.

## Overview

- **Project type:** Static, single-page portfolio website
- **Main file:** `index.html`
- **Frontend:** HTML5, CSS3, vanilla JavaScript
- **Styling:** Custom CSS with responsive layouts and CSS variables
- **Icons:** Font Awesome 6.4.0
- **Fonts:** Google Fonts (DM Sans and Playfair Display)
- **Contact form library:** EmailJS Browser SDK v4
- **Backend:** No application server or database is included in this project

## Features

### Website and navigation
- Responsive layout for desktop, tablet, and mobile screens
- Fixed navigation with a mobile slide-out menu
- Smooth scrolling to page sections
- Animated page preloader and scroll-reveal effects
- Custom pointer effects on supported desktop devices
- Scroll-to-top control

### Appearance
- Coffee-inspired brown, cream, and caramel color palette
- Dark and light themes
- Theme preference saved in browser `localStorage`
- Responsive cards, grids, buttons, and navigation

### Portfolio content
The page includes sections for:

- Introduction and portfolio overview
- Web development and technical services
- Development principles and project workflow
- Technology ecosystem and technical skills
- Certifications
- Projects and case studies
- Services and project pricing
- Frequently asked questions
- About/profile information
- Technical learning notes
- Contact information and social links

Projects presented in the portfolio include the Automated Faculty Evaluation System, School Registrar and Student Record Management System, Rhyzil Tech Company Website, Age Calculator, Client Billing & Invoice System, Visitor Log System, Library Log System, and Identity Security Lab.

### Interactive elements
- Service selection that adds selected services to the contact form
- FAQ items that can be opened and used with a keyboard
- Mobile navigation controls, including Escape-key handling
- Contact form validation and submission feedback
- Floating portfolio assistant with suggested questions and chat clearing

### Portfolio assistant
The floating assistant answers common questions about the portfolio, projects, skills, certifications, pricing, and contact details using predefined JavaScript content and keyword matching.

**Note:** This is a rule-based assistant implemented in the browser. It is not connected to a live AI model or an external AI API.

## Technology and skills shown

The portfolio describes work and learning interests in:

- HTML5, CSS, Tailwind CSS, and JavaScript
- PHP and MySQL
- Web application development and responsive UI
- Cybersecurity and information security
- Networking and Internet of Things (IoT)
- Identity, authentication, and access management
- Cloud and security concepts

The listed certifications include Microsoft-related identity and security learning, Cisco cybersecurity and JavaScript learning, and Saylor Academy courses in Information Security and Software Engineering. Refer to the website's Certifications section for the displayed credential details.

## Getting started

### 1. Download or clone the project

Place the website file in a project folder and name it `index.html` if it is not already named that.

```text
rhyzil-dev/
└── index.html
```

### 2. Run the website

No build step or package installation is required.

You can open `index.html` directly in a modern browser. For local development, you can also serve the folder with a local development server, such as the VS Code Live Server extension.

### 3. Internet connection

An internet connection is needed for externally hosted resources used by the page, including Google Fonts, Font Awesome, and the EmailJS browser library. The page itself is a static HTML file, but some visual assets and the email submission integration depend on these external services.

## Contact form configuration

The contact form uses the EmailJS browser SDK. To make email delivery work:

1. Create or access an EmailJS account.
2. Configure an EmailJS email service and template.
3. Verify that the template fields match the parameters used by the form in `index.html`.
4. Configure the appropriate EmailJS public key, service ID, and template ID in the JavaScript.
5. Test form submission and the fallback behavior.

Do not put private email-service credentials or other secrets in client-side JavaScript. A browser-exposed public key is not a substitute for server-side protection. If stronger abuse prevention is required, submit the form through a backend endpoint with server-side validation and rate limiting.

If EmailJS is unavailable, the page includes a `mailto:` fallback directing visitors to the portfolio email address.

## Security notes

The page contains client-side form checks and interaction safeguards, including input handling, email-format validation, message-length checks, and submission throttling.

These controls improve the user experience but **do not provide complete application security**. Browser-side JavaScript can be inspected or bypassed. In particular:

- Enforce validation and rate limits on a server if the form is moved to a backend.
- Never store private API keys, passwords, or service secrets in the HTML or JavaScript.
- Use HTTPS when deploying the site.
- Configure security headers at the hosting layer.
- Review external scripts and dependencies periodically.
- Treat client-side sanitization as supplementary protection, not as a replacement for safe server-side handling.

The HTML references `vercel.json` for hosting-layer security headers, but that configuration file is not included in the supplied HTML file. Add and review the deployment configuration separately if deploying to Vercel.

## Deployment

This project can be hosted as a static website on a service such as Vercel, Netlify, or GitHub Pages.

General deployment steps:

1. Put `index.html` and any required local assets in the deployment folder.
2. Configure the EmailJS integration if the contact form should send email.
3. Configure HTTPS and appropriate security headers with the hosting provider.
4. Deploy the folder as a static site.
5. Test navigation, theme switching, mobile layout, assistant interactions, and contact form behavior on the published URL.

## Browser support

Use a current version of Chrome, Firefox, Safari, or Edge. The layout uses modern CSS features and browser APIs; some decorative pointer effects are automatically omitted on touch devices.

## Project structure

The supplied project is a single HTML document. Its styles and most application logic are embedded in the file:

```text
rhyzil-dev/
├── index.html       # Page markup, CSS, and JavaScript
└── README.md        # Project documentation
```

No backend source code, database schema, package manifest, or automated test suite was included with the supplied HTML file.

## Credits and external resources

- [Google Fonts](https://fonts.google.com/)
- [Font Awesome](https://fontawesome.com/)
- [EmailJS](https://www.emailjs.com/)

---

**RHYZIL.DEV** — Web Developer & IT Student
