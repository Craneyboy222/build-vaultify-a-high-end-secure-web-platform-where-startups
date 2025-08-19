#!/bin/bash

# Build script

# Ensure necessary build tools are installed
if ! [ -x "$(command -v build-essential)" ]; then
  echo "Build tools not installed. Please run setup.sh first."
  exit 1
fi

# Clean previous builds
echo "Cleaning up previous builds..."
rm -rf dist

# Build the frontend
cd frontend
npm run build
cd ..

# Build the backend
echo "Building backend..."
npm run build

# Confirm build
if [ $? -eq 0 ]; then
  echo "Build successful!"
else
  echo "Build failed. Please check the logs above."
  exit 1
fi