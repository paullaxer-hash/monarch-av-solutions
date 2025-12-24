# Deployment Instructions for Monarch AV Solutions

## GitHub Repository Setup

Your project has been updated with the company name "Monarch AV Solutions" and configured for the domain `monarchavsolutions.com`.

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right, then "New repository"
3. Repository name: `monarch-av-solutions` (or `monarchavsolutions`)
4. Description: "Marketing website for Monarch AV Solutions - Premium AV production services in Portland, Oregon"
5. Choose **Private** or **Public** (your preference)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

### Step 2: Push to GitHub

**Option A: Use the setup script (easiest)**

```bash
cd "/Users/paullaxer/Desktop/2026 DEV/Laxer Media Rentals"
./setup-github.sh
```

The script will prompt you for your GitHub username and handle everything automatically.

**Option B: Manual setup**

```bash
cd "/Users/paullaxer/Desktop/2026 DEV/Laxer Media Rentals"

# Add the remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/monarch-av-solutions.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel (Recommended for Next.js)

1. Go to [Vercel](https://vercel.com) and sign in with GitHub
2. Click "Add New Project"
3. Import your `monarch-av-solutions` repository
4. Vercel will auto-detect Next.js settings
5. Click "Deploy"
6. Your site will be live at: `https://monarch-av-solutions.vercel.app`

### Step 4: Configure Custom Domain (Optional)

If you own `monarchavsolutions.com`:

1. In Vercel dashboard, go to your project → Settings → Domains
2. Add `monarchavsolutions.com` and `www.monarchavsolutions.com`
3. Follow DNS configuration instructions
4. Update the URLs in:
   - `app/sitemap.ts` (already set to `monarchavsolutions.com`)
   - `app/robots.ts` (already set to `monarchavsolutions.com`)
   - `app/layout.tsx` (already set to `monarchavsolutions.com`)

## Alternative Domain Options

If `monarchavsolutions.com` is not available, consider:
- `monarch-av.com`
- `monarchav.com`
- `monarchavsolutions.net`
- `monarchavsolutions.org`

Just update the URLs in the files mentioned above.

## Environment Variables (If Needed)

If you add email service or other APIs later, add environment variables in:
- Vercel: Project Settings → Environment Variables
- Local development: Create `.env.local` file

## Next Steps After Deployment

1. **Replace placeholder images** in `/public/images/` with real photos
2. **Update testimonials** in `app/page.tsx` with real client testimonials
3. **Configure contact form** to send emails (update `app/api/contact/route.ts`)
4. **Update contact info** in `lib/config.ts` with real phone/email
5. **Test all forms and links** on the live site

## Repository URL

Once created, your repository will be at:
`https://github.com/YOUR_USERNAME/monarch-av-solutions`

