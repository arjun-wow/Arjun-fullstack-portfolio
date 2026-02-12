import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { TodoProvider } from './context/TodoContext';
import ErrorBoundary from './errorBoundary/ErrorBoundary';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import TodosPage from './pages/TodosPage';
import About from './pages/About';

function App() {
  return (
    <ErrorBoundary>
      <TodoProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="todos" element={<TodosPage />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
      </TodoProvider>
    </ErrorBoundary>
  );
}
export default App;