# AnoVent - Anonymous Mental Health Support Platform

A React-based safe space for anonymous expression and emotional support. Share your thoughts without judgment and find comfort in our caring community.

## Tech Stack

- React.js
- Vite (Build tool)
- CSS for styling
- Local Storage for data persistence

## Features

- **Anonymous Posting**: Share your thoughts completely anonymously
- **Category Filtering**: Organize posts by mental health categories
- **Search Functionality**: Find relevant posts and resources
- **Crisis Resources**: Immediate help and mental health resources
- **Responsive Design**: Works on all devices
- **Local Storage**: Posts are saved in your browser

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Clone the repository:
   ```bash
   git clone [repository-url]
   cd AnoVent
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Project

1. Start the development server:
   ```bash
   npm run dev
   ```
   This will start the Vite development server, typically on port 5173

2. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

## Building for Production

1. Create a production build:
   ```bash
   npm run build
   ```

2. Preview the production build:
   ```bash
   npm run preview
   ```

## Port Management

### Finding and Killing Port Process (Windows)

If you need to terminate a process running on a specific port:

1. Find the process using the port (e.g., 5173):
   ```powershell
   netstat -ano | findstr :5173
   ```

2. Kill the process using its PID:
   ```powershell
   taskkill /PID [PID_NUMBER] /F
   ```

Alternative method:
```powershell
npx kill-port 5173
```

## Project Structure

```
├── public/          # Static assets
├── src/
│   ├── components/  # React components
│   │   ├── CreatePost.jsx
│   │   ├── Feed.jsx
│   │   ├── Header.jsx
│   │   └── Hero.jsx
│   ├── app.css     # Application styles
│   ├── app.js      # App component
│   ├── index.css   # Global styles
│   └── main.jsx    # Entry point
├── index.html      # HTML template
├── package.json    # Dependencies and scripts
└── vite.config.js  # Vite configuration
```

## Development

- The project uses Vite's hot module replacement (HMR) for fast development
- Components are organized in the `src/components` directory
- Styles are modularized per component
- Main application logic is in `src/app.js`

## Privacy & Safety

- All posts are stored locally in your browser only
- No user data is collected or transmitted
- Completely anonymous and private
- Includes immediate crisis resources

## Support Resources

- National Suicide Prevention Lifeline: 988
- Crisis Text Line: Text HOME to 741741
- Emergency Services: 911
- Mental health resources and online support

## License

Free to use and modify for personal use.