import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Facebook from "./pages/Facebook";
import Instagram from "./pages/Instagram";
import Twitter from "./pages/Twitter";
import YouTube from "./pages/YouTube";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<LoginForm setUser={setUser} />} />
          <Route path="/register" element={<RegisterForm setUser={setUser} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Header */}
        <Header />

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Chap qism: Sidebar - 25% */}
          <Sidebar className="w-1/4 bg-gray-900 text-white overflow-auto" />

          {/* O'ng qism: Main content - 75% */}
          <main className="w-3/4 flex flex-col bg-black text-white overflow-auto">
            <Topbar />
            <div className="flex-1 p-6 overflow-auto">
              <Routes>
                <Route path="/" element={<YouTube />} />
                <Route path="/facebook" element={<Facebook />} />
                <Route path="/instagram" element={<Instagram />} />
                <Route path="/twitter" element={<Twitter />} />
                <Route path="/youtube" element={<YouTube />} />
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
