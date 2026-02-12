import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Todos from './pages/Todos';
import About from './pages/About';
import ErrorTestPage from './pages/ErrorTestPage';
import Layout from './components/Layout';
import ErrorBoundary from './errorBoundary/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="todos" element={<Todos />} />
          <Route path="about" element={<About />} />
          <Route path="test-error" element={<ErrorTestPage />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}

export default App;