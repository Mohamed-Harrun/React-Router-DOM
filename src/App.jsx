import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from "./pages/Home";
import User from "./pages/User";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { Navbar } from "../Coponents/Navbar";
import { Error } from "./pages/Error";
function App(){
  return(
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/user" element={<User />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="*" element={<Error/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;