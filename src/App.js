
import './App.css';
import Card from './Components/Card';
import MyclassComponent from './Components/MyclassComponent';
import Myfirstcomponent from "./Components/Myfirstcomponent"
// import img1 from './Components/02-Equities.jpg'
// import img2 from './Components/01-ipo.jpg'
import Main from "./Components/prop-drilling/Main"
import Home_Context_api from './Components/Context-api/Home_Context_api';
import Example from './Components/Hooks/UseState';
import UseState from './Components/Hooks/UseState';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Contact from "./Components/react-router-dom/Contact"
// import Home from "./Components/react-router-dom/Home"
import About from "./Components/react-router-dom/About"
import Home from './Components/Blogs/Home'
import BlogPostPage from './Components/Blogs/BlogPostPage';
import "bootstrap/dist/css/bootstrap.min.css"
import UseEffect from './Components/Hooks/UseEffect';
import Hometest from './Components/Test/Hometest';



function App() {
  return (
  <>


  
  {/* <Myfirstcomponent /> */}
  {/* <MyclassComponent /> */}

  {/* <Card name="satyam" address="pune" imageurl={img1}/>
  <Card name="xyz" address="mumbai" imageurl={img2}/> */}
 

{/* <Main /> */}

{/* <Home_Context_api /> */}

{/* <UseState /> */}


{/* <Home /> */}


{/* <Router>
  <Routes>
    <Route path="/" element={<Home />}/>
    <Route path="/contact" element={<Contact />}/>
    <Route path="/about" element={<About />}/>
  </Routes>
</Router> */}



{/* blog */}
{/* <Home /> */}


 {/* <Router>
  <Routes>
    <Route path="/" element={<Home />}/>
   <Route path="/blog/:id" element={<BlogPostPage />}/>
  </Routes>
</Router>  */}


{/* <UseEffect /> */}



<Hometest />



  </>
  );
}

export default App;
