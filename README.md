

To install tailwind below are the steps to fallow:
step-1:
npm install -D tailwindcss@3
npx tailwindcss init
step-2:
add content inside tailwind.config.js
content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  step-3:
add below lines to the index.css
@tailwind base;
@tailwind components;
@tailwind utilities;