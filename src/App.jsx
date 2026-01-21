import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Layout from "./components/Layout";
import DashboardHome from './components/DashboardHome';
import Book from './components/Book';
import BorrowReturn from './components/BorrowReturn';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Members from './components/Members';
import Staff from './components/Staff';
import Reports from './components/Reports';
import Genres from './components/Genres';

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login />} />

        <Route 
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path='/' element={<DashboardHome />} />

          <Route path='/Book' element={<Book />} />
          <Route path='/BorrowReturn' element={<BorrowReturn />} />
          <Route path='/Members' element={<Members />} />
          <Route path='/Staff' element={<Staff />} />
          <Route path='/Reports' element={<Reports />} />
          <Route path='/Genres' element={<Genres />} />
        </Route>
        
 
      </Routes>
    </BrowserRouter>
  );
}

export default App
