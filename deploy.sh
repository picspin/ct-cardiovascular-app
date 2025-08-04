#!/bin/bash

# CT Cardiovascular Research App Deployment Script

echo "🚀 Starting deployment process for CT Cardiovascular Research App..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Build the project
echo "🔨 Building the project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully"
    echo "📁 Build files are located in the 'build' directory"
    echo ""
    echo "🌐 Deployment options:"
    echo "1. Upload 'build' folder contents to your web server"
    echo "2. Use 'npm run deploy' for GitHub Pages (if configured)"
    echo "3. Deploy to Netlify by dragging 'build' folder to netlify.com/deploy"
    echo "4. Deploy to Vercel by importing this repository"
    echo ""
    echo "🎉 Ready for deployment!"
else
    echo "❌ Build failed"
    exit 1
fi