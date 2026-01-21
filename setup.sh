#!/bin/bash

echo "Setting up Arewa Academy Management Portal..."

# Install frontend dependencies
echo "Installing frontend dependencies..."
npm install

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend
npm install

echo "Setup complete!"
echo ""
echo "To start the application:"
echo "1. Start MongoDB: mongod"
echo "2. Start backend: cd backend && npm run dev"
echo "3. Start frontend: npm run dev"
echo ""
echo "Don't forget to:"
echo "- Update .env with your MongoDB URI and Paystack keys"
echo "- Create an admin user in MongoDB"
