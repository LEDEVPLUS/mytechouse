// import "./App.css";
import Navbar from "../components/Navbar";
import Home from "../components/Home";
import Abouts from "../components/Abouts";
import Experience from "../components/Experience";
import Project from "../components/Project";
import Footer from "../components/Footer";

export default function App() {
  return (
    <div>
     <div className="p-5 md:px-[15%]">
       <Navbar /> 
       <Home />
      
     </div>
      <Abouts />
      <div className="p-5 md:px-[15%]">
        <Experience />
        <Project />
      </div >
      <Footer />
    </div>
  )
}


