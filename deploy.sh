#!/bin/bash

# Production deployment script
set -e

echo "🚀 Starting deployment..."

# Check if required environment variables are set
if [ -z "$MONGO_URI" ] || [ -z "$JWT_SECRET" ]; then
    echo "❌ Error: Required environment variables not set"
    echo "Please set MONGO_URI and JWT_SECRET"
    exit 1
fi

# Build and deploy with Docker
echo "📦 Building Docker image..."
docker build -t skinceuticals-backend:latest .

echo "🔄 Stopping existing containers..."
docker-compose down

echo "🚀 Starting new containers..."
docker-compose up -d

echo "⏳ Waiting for services to be ready..."
sleep 30

# Health check
echo "🏥 Performing health check..."
if curl -f http://localhost:5000/api/health; then
    echo "✅ Deployment successful!"
    echo "🌐 API is running at http://localhost:5000"
    echo "📊 Admin panel at http://localhost:3000/admin"
else
    echo "❌ Health check failed"
    docker-compose logs
    exit 1
fi

echo "🎉 Deployment completed successfully!"
