#!/bin/bash

# Database migration script

# Ensure Prisma is installed
if ! [ -x "$(command -v prisma)" ]; then
  echo "Prisma CLI not installed. Please run setup.sh first."
  exit 1
fi

# Run Prisma migrations
echo "Running database migrations..."
prisma migrate deploy

# Check if migrations succeeded
if [ $? -eq 0 ]; then
  echo "Database migrations applied successfully!"
else
  echo "Failed to apply database migrations."
  exit 1
fi