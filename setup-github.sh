#!/bin/bash

# Setup script for pushing Monarch AV Solutions to GitHub
# Run this script after creating your GitHub repository

echo "🚀 Setting up GitHub repository for Monarch AV Solutions"
echo ""

# Check if git remote already exists
if git remote get-url origin &>/dev/null; then
    echo "⚠️  Git remote 'origin' already exists."
    read -p "Do you want to update it? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git remote remove origin
    else
        echo "Exiting. Please update remote manually."
        exit 1
    fi
fi

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME

# Repository name
REPO_NAME="monarch-av-solutions"

echo ""
echo "📦 Adding remote repository..."
git remote add origin "https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

echo ""
echo "🌿 Setting default branch to 'main'..."
git branch -M main

echo ""
echo "📤 Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ Done! Your repository is now at:"
echo "   https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
echo ""
echo "📝 Next steps:"
echo "   1. Go to https://vercel.com and sign in with GitHub"
echo "   2. Import your repository"
echo "   3. Deploy automatically!"
echo ""

