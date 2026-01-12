import React,{lazy} from "react";
import { Route, Router, Routes } from "react-router-dom";
import Home from "./components/Home";

const About = lazy(()=> import('./components/About'))
const Contact = lazy(()=> import('./components/Contact'))
import Navbra from "./components/Navbra";
import { Suspense } from "react";


const App = () => {
  return (
    <div>
        <Navbra />
          <Suspense fallback={<h1>Loading...</h1>}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
          </Suspense>
    </div>
  );
};

export default App;
