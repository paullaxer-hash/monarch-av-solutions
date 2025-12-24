#!/bin/bash

# Non-interactive script to push to GitHub
# Usage: ./push-to-github.sh YOUR_GITHUB_USERNAME

if [ -z "$1" ]; then
    echo "Usage: ./push-to-github.sh YOUR_GITHUB_USERNAME"
    echo ""
    echo "First, create the repository at: https://github.com/new"
    echo "Repository name: monarch-av-solutions"
    echo "DO NOT initialize with README, .gitignore, or license"
    exit 1
fi

GITHUB_USERNAME=$1
REPO_NAME="monarch-av-solutions"
REPO_URL="https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

echo "🚀 Pushing Monarch AV Solutions to GitHub..."
echo "Repository: ${REPO_URL}"
echo ""

# Remove existing remote if it exists
if git remote get-url origin &>/dev/null; then
    echo "Removing existing remote..."
    git remote remove origin
fi

# Add remote
echo "📡 Adding remote repository..."
git remote add origin "${REPO_URL}"

# Ensure we're on main branch
git branch -M main

# Push
echo "📤 Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Success! Repository: https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    echo ""
    echo "Next: Deploy to Vercel at https://vercel.com"
else
    echo ""
    echo "❌ Push failed. Make sure:"
    echo "   1. Repository exists at ${REPO_URL}"
    echo "   2. You're authenticated with GitHub"
    echo "   3. Repository is empty (no README, .gitignore, or license)"
fi

