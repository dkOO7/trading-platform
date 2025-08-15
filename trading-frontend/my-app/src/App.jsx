import React from "react";
import AuthPage from "./pages/AuthPage.jsx"; // Corrected the component name to match the file

function App() {
  // The AuthPage component now manages its own state,
  // so we don't need the logic here anymore.
  return (
    // We can remove the container classes as the AuthPage handles its own layout
    <div>
      <AuthPage />
    </div>
  );
}

export default App;
