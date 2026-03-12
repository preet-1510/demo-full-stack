import { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import UserIndex from "../src/pages/index.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route index path="users/*" element={<UserIndex />}></Route>
      </Routes>
    </>
  );
}

export default App;
