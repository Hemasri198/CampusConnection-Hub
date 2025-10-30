// client/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import GlobalStyle from './styles/GlobalStyle';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import FeaturesPage from './pages/FeaturesPage'; // IMPORT THE NEW PAGE

function App() {
  const location = useLocation();

  return (
    <>
      <GlobalStyle />
      <Navbar />
      <main>
        {/* AnimatePresence enables animations when components are removed from the React tree */}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            {/* THIS IS THE UPDATED ROUTE */}
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </AnimatePresence>
      </main>
    </>
  );
}

// We need to wrap App in Router for useLocation hook to work
const AppWrapper = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper;