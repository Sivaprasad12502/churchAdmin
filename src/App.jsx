import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Layout from "./components/Layout/Layout";
import Login from "./pages/Login/Login";
import Family from "./pages/Familty/Family";
import Ward from "./pages/Ward/Ward";
import Grade from "./pages/Grade/Grade";
import Member from "./pages/Member/Member";
import RelationShip from "./pages/relationship/RelationShip";

function App() {
  return (
    <>
      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Ward />} />
          <Route path="/grade" element={<Grade />} />
          <Route path="/family" element={<Family />} />

          <Route path="/member" element={<Member />} />
          <Route path="/relationship" element={<RelationShip />} />
        </Route>
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
