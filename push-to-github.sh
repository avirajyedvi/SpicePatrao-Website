#!/bin/bash

# Script to push SpicePatrao Website to GitHub
# Make sure you've created the repository on GitHub first!

echo "🚀 Pushing SpicePatrao Website to GitHub..."
echo ""

# Check if remote already exists
if git remote get-url origin > /dev/null 2>&1; then
    echo "✅ Remote 'origin' already configured"
    git remote -v
else
    echo "📝 Please enter your GitHub repository URL:"
    echo "   Example: https://github.com/yourusername/SpicePatrao-Website.git"
    read -p "Repository URL: " repo_url
    
    if [ -z "$repo_url" ]; then
        echo "❌ No URL provided. Exiting."
        exit 1
    fi
    
    git remote add origin "$repo_url"
    echo "✅ Remote 'origin' added"
fi

echo ""
echo "📤 Pushing to GitHub..."
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo "🌐 Your repository is now live at:"
    git remote get-url origin | sed 's/\.git$//'
else
    echo ""
    echo "❌ Push failed. Please check:"
    echo "   1. Repository exists on GitHub"
    echo "   2. You have write access"
    echo "   3. Your GitHub credentials are configured"
fi

