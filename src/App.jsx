
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Notification from './components/Notification';
import Appointments from './pages/Appointments';
import Home from './pages/Home';
import Sign_Up from './pages/Sign_Up';
import Login from './pages/Login';
import GiveReviews from './pages/GiveReviews';
import ProfileCard from './components/ProfileCard';
import Footer from './components/Footer';
function App() {
  return (
    <BrowserRouter>
      <Notification />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/signup" element={<Sign_Up />} />
        <Route path="/reviews" element={<GiveReviews />} />
<Route path="/profile" element={<ProfileCard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
