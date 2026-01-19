# Simon Chambo - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS. This portfolio showcases my work as a full-stack and iOS developer.

## Features

- 🎨 **Modern Design**: Clean, professional aesthetic with generous spacing and polished UI
- 🌙 **Dark Mode**: Toggle between light and dark themes with persistent preference
- 📱 **Fully Responsive**: Mobile-first design that looks great on all devices
- ♿ **Accessible**: Semantic HTML, proper ARIA labels, keyboard navigation, and good contrast
- ⚡ **Performance Optimized**: Fast loading times with optimized images and lazy loading
- 🎭 **Smooth Animations**: Subtle animations powered by Framer Motion
- 🔍 **SEO Optimized**: Complete metadata, OpenGraph tags, sitemap, and robots.txt
- 📧 **Contact Form**: Functional contact form with API route for submissions

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/simonchambo/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with metadata
│   ├── page.tsx                  # Main page component
│   ├── robots.ts                 # Robots.txt configuration
│   └── sitemap.ts                # Sitemap configuration
├── components/
│   ├── About.tsx                 # About section
│   ├── Awards.tsx                # Awards & honors section
│   ├── BackToTop.tsx             # Back to top button
│   ├── Contact.tsx                # Contact form section
│   ├── Education.tsx              # Education section
│   ├── Experience.tsx             # Experience timeline
│   ├── Footer.tsx                 # Footer component
│   ├── Hero.tsx                  # Hero section
│   ├── Navbar.tsx                 # Navigation bar
│   ├── Projects.tsx               # Projects showcase
│   ├── Skills.tsx                 # Skills section
│   └── ThemeProvider.tsx          # Dark mode provider
├── public/                        # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Deployment

### Deploy to Vercel

The easiest way to deploy this portfolio is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com/new)
3. Vercel will automatically detect Next.js and configure the build settings
4. Click "Deploy" and your site will be live!

### Manual Deployment

1. Build the production version:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## Customization

### Update Personal Information

- Edit `components/Hero.tsx` for hero section content
- Edit `components/About.tsx` for about section
- Edit `components/Contact.tsx` for contact information
- Edit `components/Education.tsx` for education details

### Update Projects

Edit the `projects` array in `components/Projects.tsx`:

```typescript
const projects = [
  {
    title: "Your Project",
    stack: ["Tech", "Stack"],
    highlights: ["Highlight 1", "Highlight 2"],
    featured: false,
    github: "https://github.com/...",
    demo: "https://demo.com",
  },
  // ...
];
```

### Update Experience

Edit the `experiences` array in `components/Experience.tsx`.

### Update Skills

Edit the `skills` object in `components/Skills.tsx`.

### Update Social Links

Update social media links in:
- `components/Hero.tsx` (hero section icons)
- `components/Footer.tsx` (footer icons)

### Update Resume Link

Update the resume download link in `components/Hero.tsx`:
```typescript
<a href="/resume.pdf" download>
```

Make sure to add your resume PDF to the `public/` directory.

## Contact Form

The contact form is now configured to send email notifications using Resend. Here's how to set it up:

### Setup Email Notifications

1. **Create a Resend account** (free tier available):
   - Go to [https://resend.com](https://resend.com)
   - Sign up for a free account
   - Navigate to API Keys section

2. **Get your API key**:
   - Create a new API key in Resend dashboard
   - Copy the API key (starts with `re_`)

3. **Configure environment variables**:
   - Create a `.env.local` file in the root directory
   - Add the following:
     ```
     RESEND_API_KEY=re_your_api_key_here
     CONTACT_EMAIL=simonchambo2022@gmail.com
     ```
   - Replace `re_your_api_key_here` with your actual Resend API key

4. **For Vercel deployment**:
   - Go to your Vercel project settings
   - Navigate to "Environment Variables"
   - Add `RESEND_API_KEY` and `CONTACT_EMAIL` with their values
   - Redeploy your application

### How It Works

- When someone submits the contact form, you'll receive an email at `CONTACT_EMAIL` (default: simonchambo2022@gmail.com)
- The email includes the sender's name, email, message, and timestamp
- You can reply directly to the email to respond to the sender
- If Resend is not configured, submissions are logged to the console as a fallback

### Alternative Options

If you prefer not to use Resend:

1. **Database Storage**: Save submissions to MongoDB, PostgreSQL, etc.
2. **Third-party Services**: Use Formspree, Netlify Forms, or similar
3. **Other Email Services**: Modify the API route to use SendGrid, Nodemailer, etc.

## SEO Configuration

SEO metadata is configured in `app/layout.tsx`. Update the following:
- `title`: Page title
- `description`: Meta description
- `openGraph`: OpenGraph tags for social sharing
- `twitter`: Twitter card metadata

Update the `url` in `app/sitemap.ts` and `app/robots.ts` to match your domain.

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Simon Chambo
- Email: simonchambo2022@gmail.com
- Phone: 770-686-2653
- LinkedIn: [linkedin.com/in/simonchambo](https://linkedin.com/in/simonchambo)
- GitHub: [github.com/simonchambo](https://github.com/simonchambo)
