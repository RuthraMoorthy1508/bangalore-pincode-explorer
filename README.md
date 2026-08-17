# Bangalore Pincode Explorer

A full-stack web application that lets users search Bangalore PIN codes and view their associated area/post-office names.

## Features

- Search by 6-digit PIN code
- Shows area/post-office names returned by the India Post PIN Code API
- Bangalore-only validation/filtering
- Loading and error states
- Responsive React UI
- Express backend API
- Backend keeps the external API request away from the browser
- Clean project structure

## Tech Stack

- Frontend: React, Vite, CSS
- Backend: Node.js, Express
- External API: India Post PIN Code API
- Deployment-ready for common Node/React hosting platforms

## Project Structure

```text
bangalore-pincode-explorer/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
├── server/
│   ├── server.js
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## Run Locally

### 1. Install dependencies

```bash
npm install
npm run install-all
```

### 2. Start frontend and backend

```bash
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

## API

### GET `/api/pincode/:pincode`

Example:

```text
GET http://localhost:5000/api/pincode/560001
```

The backend validates the PIN code and checks whether the returned delivery location belongs to Bangalore/Bengaluru. It returns the matching area/post-office information.

## Notes

The app uses the public India Post PIN Code API:

```text
https://api.postalpincode.in/pincode/{PINCODE}
```

For a production deployment, add rate limiting, caching, request logging, and a stronger location validation strategy.

## Author

Ruthra
