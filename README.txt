Fake News Detection Frontend (React + Tailwind)

This is a fully responsive React + Tailwind CSS frontend template for a Fake News Detection web application.

Features:
- React + Vite setup
- Tailwind CSS styling
- Sticky navbar with navigation: Home, Detect, About, Login
- Hero (Home) section
- Detect section with news textarea and demo "prediction" card
- About section describing project
- Login section with fields: Name, Email, State
- Responsive layout for mobile, tablet, desktop

How to run (steps):

1. Make sure Node.js is installed (recommended v18+).
2. Extract the ZIP into a folder.
3. Open terminal in that folder and run:
   npm install
4. Then start dev server:
   npm run dev
5. Open the URL shown in terminal (usually http://localhost:5173).

To connect with your real backend fake-news API:
- Open src/components/NewsForm.jsx
- In handleSubmit, replace the setTimeout() dummy logic with a real fetch() call to your Python/PHP API endpoint.
