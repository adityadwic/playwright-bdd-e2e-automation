# Use official Playwright image for consistent browser versions
FROM mcr.microsoft.com/playwright:v1.40.1-jammy

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Set environment variables
ENV CI=true
ENV HEADLESS=true
ENV TEST_ENV=ci
ENV LOG_LEVEL=INFO

# Create directories for reports
RUN mkdir -p reports screenshots videos allure-results

# Default command - run smoke tests
CMD ["npm", "run", "test:smoke"]
