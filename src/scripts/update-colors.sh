#!/bin/bash

# This script replaces violet colors with blue colors across all TSX files
# Run from the project root

find src/app/pages -name "*.tsx" -type f -exec sed -i '' \
  -e 's/violet-600/blue-600/g' \
  -e 's/violet-700/blue-700/g' \
  -e 's/violet-100/blue-100/g' \
  -e 's/violet-50/blue-50/g' \
  -e 's/violet-200/blue-200/g' \
  -e 's/violet-800/blue-800/g' \
  -e 's/violet-900/blue-900/g' \
  {} \;

echo "Color replacement complete!"
