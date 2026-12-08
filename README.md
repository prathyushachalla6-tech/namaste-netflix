
rafce means -> reactArrowFunctionExportComponent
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

#Netflix GPT

- Create React App
- Configured TailwindCSS
- Header
- Login Form
- Sign Up Form
-form validation
-firebase setup
- Deploying our app to prodution
- Create SignUp User Account
-Implement signin user api
-created Redux store with userSlice
-

#Features
-Login/SignUp
    -Sign In/Sign Up Form
    -redirect to browse page

-Browse (after authentication)
   -Header
   -Main Movie
      -Trailer in background
      -Title & Description
      -Movie Suggestions
          -MovieLists * N
NetflixGPT
   -Search Bar
   -Movie Suggestions
   

For form validation:
use formik

Steps for deployment:
1.Install firebase CLI -> npm install -g firebase-tools
2.Firebase Login - firebase login
3.Intialize Firebase - firebase init hosting
4.select the public directory to build , then choose Yes for single-page app rewrites
5.Run npm run build then firebase deploy --only hosting (or) firebase deploy

Firebase:
https://console.firebase.google.com/project/netflixgpt-add70/authentication/users
https://firebase.google.com/docs/auth/web/password-auth?_gl=1*hd8wi1*_up*MQ..&gclid=Cj0KCQiAz9nYBhDbARIsAHKZyotgLFfla8PUy3OVb3vdW7YUH2VKqviZXRFp9YcNTZ4Ipe1RR-9hadgaAiSrEALw_wcB&gbraid=0AAAAADpUDOiXq-VPeXH3LTAHNSAKOl0km