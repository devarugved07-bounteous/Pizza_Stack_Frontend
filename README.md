
# Pizza Mania Frontend

A React.js single-page application (SPA) for managing pizzas. It connects to the Pizza API backend to display, add, update, and delete pizzas with a simple and user-friendly interface.

---

## Features

* View all pizzas fetched from the backend
* Add new pizzas via a modal form
* Edit existing pizzas with pre-filled forms
* Delete pizzas with confirmation prompt
* Basic authorization token sent with API requests
* Form validation with user-friendly error messages

---

## Technologies Used

* React.js (using hooks like `useState` and `useEffect`)
* Fetch API for communicating with backend
* CSS for basic styling and modal UI

---

## Getting Started

### Prerequisites

* Node.js installed
* Access to running Pizza API backend (default at `http://localhost:3000`)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yourusername/pizza-frontend.git
   cd pizza-frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create `.env` file** in the root directory to configure backend URL and auth token:

   ```
   VITE_API_URL=UR_URL
   VITE_AUTH_TOKEN=UR_TOKEN
   ```

4. **Start the development server:**

   ```bash
   npm run dev
   ```

5. Open your browser and navigate to [http://localhost:5173](http://localhost:5173) (default for Vite) to see the app.

---

## Environment Variables

The frontend uses Vite's environment variables prefixed with `VITE_`:

| Variable          | Description                 | Default                        |
| ----------------- | --------------------------- | ------------------------------ |
| `VITE_API_URL`    | Base URL of the backend API | `UR_URL`                       |
| `VITE_AUTH_TOKEN` | Authorization token for API | `UR_TOKEN`                     |

---

## Usage

* Click **Add Pizza** to open the modal and add a new pizza.
* Click **Edit** on a pizza card to update pizza details.
* Click **Delete** on a pizza card to remove it after confirmation.
* Form inputs require all fields filled before submission.
* All requests include the authorization token header.

---

## Folder Structure

```
src/
├── App.jsx          # Main React component with pizza logic
├── index.jsx        # ReactDOM render
├── styles.css       # Basic CSS styles
```

---

## Important Notes

* The app expects the backend API to be running and accessible via the URL specified in `VITE_API_URL`.
* Authorization token should match the backend's `AUTH_TOKEN` for successful requests.
* Errors during API calls are logged to console and basic user feedback is shown.

---

## Scripts

* `npm run dev` — Start development server
* `npm run build` — Build production-ready files
* `npm run preview` — Preview production build

---

## Troubleshooting

* **`'process' is not defined` errors?**
  This typically happens if you try to use Node.js globals in the frontend. Use `.env` variables instead and access them with `import.meta.env.VITE_VARIABLE_NAME`.

* **CORS issues?**
  Make sure your backend has CORS enabled for your frontend origin.

---

## Contributing

Feel free to open issues or submit pull requests to improve the app!

