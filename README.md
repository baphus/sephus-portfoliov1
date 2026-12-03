# Josephus Sarsonas Portfolio

## Description
Personal portfolio website for Josephus Sarsonas. It presents professional experience, technical skills, education, community roles, and selected software projects with in-page case studies. On wide screens with a mouse, the home page becomes an interactive Mac OS X Tiger-style desktop with windows, a Dock, Spotlight search, and widgets. Phones and tablets get the standard page.

## Technologies Used
- **Framework:** Next.js 15 with React 18 and TypeScript
- **Styling:** Tailwind CSS and shadcn/ui
- **Animations:** Framer Motion
- **Forms and validation:** React Hook Form and Zod
- **Email:** Nodemailer (Gmail SMTP)
- **Icons:** Lucide React
- **Hosting:** Vercel

## Setup Instructions
### Prerequisites
- Node.js 18 or later
- npm

### Run locally
1. Clone the repository:
   ```bash
   git clone https://github.com/baphus/sephus-portfoliov1.git
   cd sephus-portfoliov1
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:9002](http://localhost:9002) in a browser.

### Environment variables (optional)
Create an ignored `.env.local` file for local testing, or add the variables in Vercel under **Settings → Environment Variables**. Do not commit credentials.

```text
# Contact form (use a Gmail App Password)
GMAIL_USER=
GMAIL_APP_PASSWORD=

# Spotify "now playing"
SPOTIFY_CLIENT_ID=
SPOTIFY_CLIENT_SECRET=
SPOTIFY_REFRESH_TOKEN=
```

The site runs without these. The contact form won't send mail, and the Spotify widget shows nothing playing.

### Other commands
```bash
npm run build     # Create production build
npm run start     # Start production server
npm run typecheck # Check TypeScript types
```

## Live Website
[https://sephus.tech](https://sephus.tech)

## Screenshots
![Portfolio resume preview](public/resume-preview.png)
