#!/bin/bash

echo "🚀 Starting Arewa Academy..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "❌ MongoDB is not running. Please start MongoDB first:"
    echo "   brew services start mongodb/brew/mongodb-community"
    echo "   or: mongod"
    exit 1
fi

echo "✅ MongoDB is running"

# Start backend in background
echo "🔧 Starting backend server..."
cd backend
npm run dev &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend
echo "🎨 Starting frontend..."
cd ..
npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT
