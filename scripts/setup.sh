#!/bin/bash

# Setup script

# Ensure script is run with root privileges
if [[ $EUID -ne 0 ]]; then
   echo "This script must be run as root" 
   exit 1
fi

# Update system packages
apt-get update -y

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | bash -
apt-get install -y nodejs

# Install PostgreSQL
apt-get install -y postgresql postgresql-contrib

# Install additional dependencies
apt-get install -y build-essential libssl-dev

# Install Prisma CLI globally
npm install -g prisma

# Install Terraform
wget https://releases.hashicorp.com/terraform/1.0.0/terraform_1.0.0_linux_amd64.zip
unzip terraform_1.0.0_linux_amd64.zip
mv terraform /usr/local/bin/

# Install AWS CLI
apt-get install -y awscli

# Install OpenTelemetry
npm install @opentelemetry/api @opentelemetry/node

# Install all project dependencies
npm install

# Setup environment variables
cp .env.example .env

# Generate Prisma client
prisma generate

# Initialize database
./scripts/migrate.sh
./scripts/seed.sh

# Completed
echo "Setup complete!"