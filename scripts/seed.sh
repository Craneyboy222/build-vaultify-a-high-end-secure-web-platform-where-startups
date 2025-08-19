#!/bin/bash

# Database seeding script

# Ensure Prisma is installed
if ! [ -x "$(command -v prisma)" ]; then
  echo "Prisma CLI not installed. Please run setup.sh first."
  exit 1
fi

# Seed the database with initial data
echo "Seeding database with initial data..."
prisma db seed

# Check if seeding succeeded
if [ $? -eq 0 ]; then
  echo "Database seeding completed successfully!"
else
  echo "Failed to seed database."
  exit 1
fi