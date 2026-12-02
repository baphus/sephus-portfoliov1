# Josephus Sarsonas Portfolio

Personal portfolio website for Josephus Sarsonas. It presents professional experience, technical skills, education, and selected software projects.

## Live Website

[https://sephus.tech](https://sephus.tech)

## Technologies Used

- **Framework:** Next.js 15 with React 18 and TypeScript
- **Styling:** Tailwind CSS and shadcn/ui
- **Animations:** Framer Motion
- **Forms and validation:** React Hook Form and Zod
- **Icons:** Lucide React
- **AI integrations:** Genkit and Google AI

## Setup Instructions

### Prerequisites

- Node.js 18 or later
- npm

### Run locally

1. Clone repository:

   ```bash
   git clone https://github.com/baphus/sephus-portfoliov1.git
   cd sephus-portfoliov1
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:9002](http://localhost:9002) in browser.

### Contact form email

The contact form uses Nodemailer and Gmail SMTP. It sends mail to `sarsonasjosephuskim@gmail.com`; replies go to the visitor through the email's `Reply-To` header.

1. Enable 2-Step Verification on the Gmail account, then create a Gmail App Password for Mail.
2. In Vercel, open the project at **Settings → Environment Variables** and add these variables for **Production** (add them to Preview and Development too if those deployments should send mail):

   ```text
   GMAIL_USER=sarsonasjosephuskim@gmail.com
   GMAIL_APP_PASSWORD=<16-character Gmail app password>
   ```

3. Redeploy after saving variables. Do not commit credentials to `.env*` files; they are ignored deliberately.

For local testing, set the same values in an ignored `.env.local`, then run `npm run dev`.

## Available Commands

```bash
npm run dev       # Start development server on port 9002
npm run build     # Create production build
npm run start     # Start production server
npm run typecheck # Check TypeScript types
```

## Screenshots

![Portfolio resume preview](public/resume-preview.png)
