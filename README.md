# CMPT370_06_T7_W2026

## Team Members
- Nolan Le - ift201
- Mohammed Ayaan Khan - yqp826
- Duke Le - jeg312
- Ali Ahmed - cmn603

## Project Title - Pantry ProMax - A smart recipe planner for everyone:

## Product Description
Pantry ProMax is a recipe planning application that helps users manage their virtual pantry
inventory and generates healthy meal plans based on the ingredients they already have. The
application helps to reduce food waste, save time, remind of expiration, and plan meals
quickly by matching available ingredients.

## Technology Requirements
- Frontend: React.js
- Backend: 
        - Node.js + Express.js for RESTful API 
        - JWT, bcrypt
        - Mongoose for Object Data Modeling (ODM)
- Database: MongoDB
- Development: Git + GitLab, Docker
- An external recipe API for sample recipes: Spoonacular API

## Getting Started
### How to Run the Project:
1. Install Node.js and make sure you have access to a MongoDB database.
2. Open a terminal in the `backend` folder and install dependencies:

        ```powershell
        cd backend
        npm install
        ```

3. Create a `backend/.env` file with your environment variables:

        ```env
        MONGODB_URI=your_mongodb_connection_string
        SPOONACULAR_API_KEY=your_spoonacular_api_key
        ```

        `MONGODB_URI` is required for the server to start. `SPOONACULAR_API_KEY` is required for
        recipe search features that call the Spoonacular API.

4. Start the backend server:

        ```powershell
        npm run dev
        ```

        If you do not want live reload, use `npm start` instead.

5. Open `http://localhost:3000` in your browser.

        The Express server serves the frontend pages from the `pages/` folder, so you can navigate
        to the app through the backend URL once the server is running.
