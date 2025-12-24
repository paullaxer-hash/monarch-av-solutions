# Quick Start - GitHub Setup

## Option 1: Automated Script (Recommended)

Run this command in your terminal:

```bash
cd "/Users/paullaxer/Desktop/2026 DEV/Laxer Media Rentals"
./create-and-push.sh
```

The script will:
1. Ask for your GitHub username
2. Guide you to create the repository on GitHub
3. Automatically push your code

## Option 2: Manual Steps

### Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `monarch-av-solutions`
3. Description: `Marketing website for Monarch AV Solutions`
4. Choose Private or Public
5. **DO NOT** check "Add a README file"
6. Click "Create repository"

### Step 2: Push to GitHub

After creating the repo, run these commands (replace `YOUR_USERNAME` with your GitHub username):

```bash
cd "/Users/paullaxer/Desktop/2026 DEV/Laxer Media Rentals"

git remote add origin https://github.com/YOUR_USERNAME/monarch-av-solutions.git
git branch -M main
git push -u origin main
```

You may be prompted for your GitHub credentials. If you have 2FA enabled, you'll need to use a Personal Access Token instead of your password.

## What's Next?

After pushing to GitHub:
1. Go to https://vercel.com
2. Sign in with GitHub
3. Import `monarch-av-solutions`
4. Click Deploy!

Your site will be live in minutes! 🚀

