#!/bin/bash

# Test script

# Run unit tests
echo "Running unit tests..."
npm run test:unit

# Run integration tests
echo "Running integration tests..."
npm run test:integration

# Run end-to-end tests
echo "Running end-to-end tests..."
npm run test:e2e

# Check for test failures
if [ $? -eq 0 ]; then
  echo "All tests passed successfully!"
else
  echo "Some tests failed. Please check the logs above."
  exit 1
fi