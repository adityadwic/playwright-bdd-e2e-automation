#!/bin/bash

# Clean old reports script
# This script removes heavy report files to keep repository size efficient

echo "🧹 Cleaning up old reports and artifacts..."

# Remove screenshots
if [ -d "screenshots" ]; then
  rm -rf screenshots/*
  echo "   ✓ Cleaned screenshots/"
fi

# Remove videos
if [ -d "videos" ]; then
  rm -rf videos/*
  echo "   ✓ Cleaned videos/"
fi

# Remove reports
if [ -d "reports" ]; then
  rm -rf reports/*
  echo "   ✓ Cleaned reports/"
fi

# Remove allure results
if [ -d "allure-results" ]; then
  rm -rf allure-results/*
  echo "   ✓ Cleaned allure-results/"
fi

# Remove allure report
if [ -d "allure-report" ]; then
  rm -rf allure-report
  echo "   ✓ Cleaned allure-report/"
fi

# Remove test results
if [ -d "test-results" ]; then
  rm -rf test-results/*
  echo "   ✓ Cleaned test-results/"
fi

# Remove playwright report
if [ -d "playwright-report" ]; then
  rm -rf playwright-report/*
  echo "   ✓ Cleaned playwright-report/"
fi

echo "✅ Cleanup complete!"
