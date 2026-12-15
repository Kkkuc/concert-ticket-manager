import { Route, Routes } from "react-router"
import Layout from "./components/layout/Layout.tsx";
import HomePage from "./pages/HomePage.tsx";
import EventsPage from "./pages/EventsPage.tsx";
import EventDetailsPage from "./pages/EventDetailsPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import RegisterPage from "./pages/RegisterPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import AuthLayout from "./components/auth/AuthLayout.tsx";

function App() {

  return (
      <div>
          <Routes>
              <Route path="/" element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="events" element={<EventsPage />} />
                  <Route path="events/:eventId" element={<EventDetailsPage />} />
              </Route>

              <Route element={<AuthLayout />}>
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
              </Route>

              <Route path="*" element={<NotFound />} />
          </Routes>
      </div>
  ) 
}

export default App