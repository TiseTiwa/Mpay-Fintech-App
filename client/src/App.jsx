import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home2 from "./Pages/Home2";
import AboutUs2 from "./Pages/AboutUs2";
import Services from "./Pages/Services";
import RootLayout from "./layout/RootLayout";
import Error from "./pages/Error";
import ContactUs from "./Pages/ContactUs";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AuthLayout from "./layout/AuthLayout";
import { Toaster } from "react-hot-toast";
import LearnMore from "./pages/LearnMore";
import PrivateRoute from "./utils/PrivateRoute";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <>
      <Router>
        <Toaster position="top-center" />
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Home2 />} />
            <Route path="/contact" element={<ContactUs />} />

            <Route element={<RootLayout />}>
              <Route path="/about" element={<AboutUs2 />} />
              <Route path="/services" element={<Services />} />
              <Route element={<PrivateRoute />}>
                <Route path="/learn" element={<LearnMore />} />
              </Route>
            </Route>

            <Route element={<AuthLayout />}>
              <Route path="/signup" element={<Register />} />
              <Route path="/signin" element={<Login />} />
            </Route>
            <Route path="*" element={<Error />} />
          </Routes>
        </AuthProvider>
      </Router>
    </>
  );
}

export default App;

// https://mpay-server-ozr6.onrender.com
