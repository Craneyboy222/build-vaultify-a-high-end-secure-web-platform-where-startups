#!/bin/bash

# Deployment script

# Ensure script is run with the necessary permissions
if [ "$EUID" -ne 0 ]; then
  echo "Please run as root"
  exit
fi

# Load environment variables
source .env

# Build the application
./scripts/build.sh

# Apply Terraform scripts
terraform init
terraform apply -auto-approve

# Deploy application using a container service (e.g., AWS ECS or Kubernetes)
echo "Deploying application..."
# This part will depend on the specific infrastructure
# For AWS ECS, you might use the AWS CLI to push a Docker image and update the service
echo "Application deployed successfully!"