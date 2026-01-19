# Deployment Instructions

## Deploy to GitHub

Follow these steps to deploy your portfolio to GitHub:

### 1. Initialize Git (if not already done)

```bash
cd /Users/simonchambo/portfolio
git init
```

### 2. Add the Remote Repository

```bash
git remote add origin https://github.com/chamboSimon/portfolio.git
```

If the remote already exists, update it:
```bash
git remote set-url origin https://github.com/chamboSimon/portfolio.git
```

### 3. Stage All Files

```bash
git add .
```

### 4. Create Initial Commit

```bash
git commit -m "Initial commit: Portfolio website with Next.js, TypeScript, and Tailwind CSS"
```

### 5. Push to GitHub

```bash
git branch -M main
git push -u origin main
```

If you encounter authentication issues, you may need to:
- Use a Personal Access Token instead of password
- Set up SSH keys
- Use GitHub CLI: `gh auth login`

### 6. Deploy to Vercel (Recommended)

After pushing to GitHub:

1. Go to [vercel.com](https://vercel.com)
2. Sign in with your GitHub account
3. Click "Add New Project"
4. Import your `chamboSimon/portfolio` repository
5. Vercel will auto-detect Next.js settings
6. Add environment variables (if using Resend for contact form):
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
7. Click "Deploy"

Your site will be live at `https://your-project-name.vercel.app`

### 7. Optional: Custom Domain

In Vercel project settings, you can add a custom domain if you have one.

## Important Notes

- Make sure `.env.local` is in `.gitignore` (it should be)
- Never commit API keys or secrets to GitHub
- Add environment variables in Vercel dashboard for production
- The contact form requires Resend API key to send emails (see README.md)
