# FaceGuard Frontend

React + Next.js frontend for the FaceGuard AI Consent Verification System.

## Features

- **Identity Owner Dashboard**: Register faces and manage consent requests
- **Creator Dashboard**: Upload content and track verification status
- **Dark Mode UI**: Modern, dark-mode friendly design
- **Real-time Status**: Check verification status and consent tokens

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
npm start
```

## Environment Variables

Create a `.env.local` file if you need to change the API URL:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

