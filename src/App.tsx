import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Solution from './pages/Solution';
import Purchase from './pages/Purchase';
import Collaboration from './pages/Collaboration';
import Achievement from './pages/Achievement';
import About from './pages/About';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solution" element={<Solution />} />
          <Route path="/purchase" element={<Purchase />} />
          <Route path="/collaboration" element={<Collaboration />} />
          <Route path="/achievement" element={<Achievement />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;