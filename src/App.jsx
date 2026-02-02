import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import Login from './Pages/Login/Login'
import Form from './Pages/FormsAvaliacoes/FormAva';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="" element={<Navigate to="/login" />} />
        <Route path="/form" element={<Form />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
