import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import PartyWork from "./components/PartyWork";
import Updates from "./components/Updates";
import Footer from "./components/Footer";
import Gallery from "./components/gallery";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <Home />
      <About />
      <PartyWork />
      <Gallery/>
      <Updates />
      <Footer />
    </div>
  );
}

export default App;
