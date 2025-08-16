import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from './components/Navbar/NavBar';
import Marriage from './components/Category/Marriage';
import Birthday from './components/Category/Birthday';
import HomeCeremony from './components/Category/HomeCeremony';
import Home from './components/Home/Home';
import Contact from './components/Contact';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/marriage" element={<Marriage />} />
        <Route path="/category/birthday" element={<Birthday />} />
        <Route path="/category/home-ceremony" element={<HomeCeremony />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<div style={{ padding: '20px', backgroundColor:'red'}}>Admin Page</div>} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
