import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Listings from "@/pages/Listings";
import PropertyDetails from "@/pages/PropertyDetails";
import About from "@/pages/About";
import { Toaster } from "@/components/ui/sonner";
import PageNotFound from "./pages/PageNotFound";
import "./index.css";

export function App() {
  return (
    <>
      <Toaster />
      <Header />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/listings" element={<Listings />}></Route>
        <Route path="/properties/:id" element={<PropertyDetails />} />
        {/** Not found routes */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
