# Founding Full-Stack Engineer - Take-Home Assignment

## Overview

**Tech Stack:** Vite + ReactJS, ShadCN, TailwindCSS, Express, Node.js

---

### Backend Setup

```bash
cd backend
# Install dependencies
npm install

# Run the backend
nodemon ./server.js
```
Default server will run at port 4000


### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
Create an .env file, in the root of the frontend folder, with the variable VITE_BACKEND_URL, defaulting it to "http://localhost:4000"

---

### Running the app
- Go to your browser and open http://localhost:5173

### Explanation
- Created a flexible wrapper with as less restrictions as possible.
- Allows for any keys and different schemas to be accommodated. 
- UI displays the steps in a timeline form which makes it easy to debug

### Limitations
- Because of a loose schema, focus on dataset's important features like evaluation metrics was not given. 
- Cannot query the data based on parameters like rating, test failure/passing etc..
- No searchbar in the UI for easy navigation through the logs
