# SWAPI Explorer React Application

This project is a simple React single-page application (SPA) created using Vite and React Router. The main layout is defined in App.tsx, where a navigation bar is placed at the top and the routed page content is displayed below it. Because the navbar is positioned outside the Routes block, it remains visible on every page while only the main content area changes based on the current URL.

Each resource page (Films, People, Planets, Species) fetches data from the public Star Wars API (SWAPI) when the component loads. This is done using the useEffect hook with async/await. The API response is converted from JSON and stored in component state using useState. The data array is then rendered by mapping over it and displaying simple information cards for each item such as title, name, or other basic attributes.

The Home page acts as a landing screen that introduces the app and provides navigation to all categories. Both the navbar menu items and the Home page cards use React Router’s Link component, which updates the URL and loads the corresponding page without refreshing the browser. Styling throughout the project is applied using inline CSS for clarity and simplicity. The application does not use any database or backend service, since all data is retrieved directly from SWAPI and displayed in the interface.
