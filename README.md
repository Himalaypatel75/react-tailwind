# react-tailwind
React and tailwind learning

## Creating a New React Project

### Option 1: Using Vite (Recommended)

Vite is a fast build tool that provides a better development experience:

```bash
# Create a new React project with Vite
npm create vite@latest my-react-app -- --template react

# Navigate to the project directory
cd my-react-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Option 2: Using Create React App

Traditional way to create a React application:

```bash
# Create a new React project
npx create-react-app my-react-app

# Navigate to the project directory
cd my-react-app

# Start the development server
npm start
```

### Setting Up Tailwind CSS

After creating your React project, set up Tailwind CSS:

1. **Install Tailwind CSS and its dependencies:**
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   ```

2. **Initialize Tailwind CSS:**
   ```bash
   npx tailwindcss init -p
   ```

3. **Configure `tailwind.config.js`:**
   ```js
   /** @type {import('tailwindcss').Config} */
   export default {
     content: [
       "./index.html",
       "./src/**/*.{js,ts,jsx,tsx}",
     ],
     theme: {
       extend: {},
     },
     plugins: [],
   }
   ```

4. **Add Tailwind directives to your CSS file** (e.g., `src/index.css`):
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

5. **Import the CSS file in your main entry point** (e.g., `src/main.jsx` or `src/index.js`):
   ```js
   import './index.css'
   ```

Now you're ready to use Tailwind CSS classes in your React components!
