
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AddMedicine from "./pages/AddMedicine";
import EditMedicine from "./pages/EditMedicine";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Dashboard />} />

        <Route
          path="/add-medicine"
          element={<AddMedicine />}
        />

        <Route
          path="/edit-medicine/:id"
          element={<EditMedicine />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
