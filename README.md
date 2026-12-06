# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### Connect the backend to MySQL (first-time setup)

Make sure MySQL Server is installed and running. Open a terminal in the project folder (`bloodcells.lk-main`, the folder that contains `package.json` and `backend/`):

1. Install dependencies (if not already installed):

```powershell
npm install
cd backend
npm install
```

2. Create the backend's local environment file inside `backend/`:

```powershell
Copy-Item .env.example .env
```

3. Open `backend/.env` and set `DB_HOST`, `DB_PORT`, `DB_USER`, and `DB_PASSWORD` to match your MySQL server. The default database name is `nbts`. Keep this file private; do not share or commit your database password.

On this machine, port `5000` is already used by another server. Set `PORT=5001` in `backend/.env` — the frontend's ignored `.env.local` file (`REACT_APP_API_URL=http://localhost:5001`) points to it. Keep those local settings in place.

4. Create the database and tables, then start the backend:

```powershell
npm run db:setup
npm start
```

Keep the backend terminal open. Visit [http://localhost:5001/health/db](http://localhost:5001/health/db); a successful connection returns `{"success":true,"database":"connected"}`. If it reports an error, check that MySQL is running and the connection details in `backend/.env` are correct.

To use the app, open a second terminal in the project folder (`bloodcells.lk-main`) and run `npm start` to start the frontend.

### Run the project after closing and reopening

After closing VS Code, closing the terminals, or restarting your computer, you do **not** need to re-run `npm install` or `npm run db:setup`. Just follow these steps:

1. **Make sure MySQL Server is running** (for example, via Windows Services, MySQL Workbench, or XAMPP).
2. **Open the project folder in VS Code** (`bloodcells.lk-main`, the folder containing `package.json` and `backend/`).
   > **Note:** If you opened the outer `bloodcells.lk-main` folder instead, run `cd bloodcells.lk-main` first in each terminal before running the commands below.
3. **Terminal 1 — Start the backend** (runs at [http://localhost:5001](http://localhost:5001)):

```powershell
cd backend
npm start
```

Wait until you see `Server running on port 5001` and `MySQL connection established.` in the terminal.

4. **Terminal 2 — Start the frontend** (runs at [http://localhost:3000](http://localhost:3000)):

Open a second terminal in the project folder (`bloodcells.lk-main`) and run:

```powershell
npm start
```

Your browser will open [http://localhost:3000](http://localhost:3000) automatically (or open it manually).

5. **Keep both terminals open** while using the application.

#### Stopping and restarting later

- To stop either server, click inside its terminal and press `Ctrl+C` (if Windows PowerShell prompts `Terminate batch job (Y/N)?`, type `Y` and press `Enter`).
- Whenever you reopen the project later, repeat steps 1–4 above.

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
