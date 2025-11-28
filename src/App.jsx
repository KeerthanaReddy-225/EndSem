import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Container } from "@mui/material";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Courses from "./components/Courses";
import Profile from "./components/Profile";
import Login from "./components/Login";
import Registration from "./components/Registration";

function App() {
  const [user, setUser] = useState(null);
  const [courses] = useState([
    { id: 1, code: "CS101", title: "Intro to Computer Science" },
    { id: 2, code: "MATH201", title: "Calculus II" },
    { id: 3, code: "ENG150", title: "Academic Writing" },
  ]);

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Dashboard user={user} courses={courses} />} />
          <Route path="/courses" element={<Courses courses={courses} />} />
          <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Registration />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;
