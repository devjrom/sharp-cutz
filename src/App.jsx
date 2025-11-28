import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Book from "./pages/Book";
import Success from "./pages/Success";
import Dashboard from "./pages/Dashboard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./pages/About";
import Gallery from "./pages/Gallery";


function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/book" element={<Book />} />
              <Route path="/success" element={<Success />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;