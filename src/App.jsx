// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import HomePage from './HomePage.jsx';
import AboutPage from './AboutPage.jsx';
import Navbar from './Navbar.jsx';
import Board from "./App2.jsx"
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/board" element={<Board />} />
      </Routes>
    </>
  );
}

export default App;