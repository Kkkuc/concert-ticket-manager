import { useEffect, useState } from 'react'
import { Route, Routes } from "react-router"
import Layout from "./components/Layout.tsx";
import HomePage from "./pages/HomePage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import RegisterPage from "./pages/RegisterPage.tsx";
import NotFound from "./pages/NotFound.tsx";

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('/api/home')
        .then((res) => res.json())
        .then((data) => setMessage(data.message))
  }, [])

  return (
      <div>
        <p>{message}</p>
          <Routes>
              <Route path="/" element={<Layout />}>
                  <Route index element={<HomePage />} />
              </Route>
              <Route path="*" element={<NotFound />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
          </Routes>
      </div>
  ) 
}

export default App