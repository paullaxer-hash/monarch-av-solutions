#!/bin/bash

# Complete setup script for Monarch AV Solutions GitHub repository
# This script will guide you through creating the repo and pushing the code

echo "🚀 Monarch AV Solutions - GitHub Setup"
echo "========================================"
echo ""

# Step 1: Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME

if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ GitHub username is required. Exiting."
    exit 1
fi

REPO_NAME="monarch-av-solutions"
REPO_URL="https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"

echo ""
echo "📦 Repository will be: ${REPO_URL}"
echo ""
echo "Step 1: Create the GitHub repository"
echo "--------------------------------------"
echo "1. Open this URL in your browser:"
echo "   https://github.com/new"
echo ""
echo "2. Fill in the form:"
echo "   - Repository name: ${REPO_NAME}"
echo "   - Description: Marketing website for Monarch AV Solutions"
echo "   - Choose Private or Public"
echo "   - ⚠️  DO NOT check 'Add a README file'"
echo "   - ⚠️  DO NOT add .gitignore or license"
echo ""
echo "3. Click 'Create repository'"
echo ""
read -p "Press Enter once you've created the repository..."

# Check if remote already exists
if git remote get-url origin &>/dev/null; then
    echo ""
    echo "⚠️  Git remote 'origin' already exists."
    CURRENT_URL=$(git remote get-url origin)
    echo "   Current: ${CURRENT_URL}"
    read -p "Do you want to update it to ${REPO_URL}? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git remote remove origin
    else
        echo "Keeping existing remote. Exiting."
        exit 1
    fi
fi

echo ""
echo "Step 2: Connecting and pushing to GitHub"
echo "----------------------------------------"

# Add remote
echo "📡 Adding remote repository..."
git remote add origin "${REPO_URL}.git" 2>/dev/null || {
    echo "❌ Failed to add remote. It may already exist."
    exit 1
}

# Set branch to main
echo "🌿 Setting branch to 'main'..."
git branch -M main

# Push to GitHub
echo "📤 Pushing code to GitHub..."
echo ""
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Success! Your repository is now live at:"
    echo "   ${REPO_URL}"
    echo ""
    echo "🎉 Next step: Deploy to Vercel"
    echo "   1. Go to https://vercel.com"
    echo "   2. Sign in with GitHub"
    echo "   3. Import ${REPO_NAME}"
    echo "   4. Click Deploy!"
    echo ""
else
    echo ""
    echo "❌ Push failed. Common issues:"
    echo "   - Repository not created yet (go back to step 1)"
    echo "   - Authentication required (you may need to enter credentials)"
    echo "   - Check your internet connection"
    echo ""
    echo "You can try pushing manually with:"
    echo "   git push -u origin main"
fi

