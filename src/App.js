// // import logo from './logo.svg';
// import './App.css';
// import RegistrationForm from './Components/Registration';
// import Home from './Pages/Home';
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import Navbar from './Components/Navbar';
// // import RegistrationForm from './Components/Registration';

// function App() {
//   return (
//     <div>
//        {/* <RegistrationForm/> */}
//       {/* <Navbar/> */} 
//       {/* <Home/> */}
//       <Route path="/" element={<Home/>} />
//         <Route path="/register" element={<RegistrationForm/>} />
//     </div>
//   );
// }

// export default App;



import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import RegistrationForm from './Components/Registration';
import GetQuote from './Components/GetQuote';

// import Home from './Components/Home';
// import RegistrationForm from './Components/Registration';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/register" element={<RegistrationForm/>} />
        <Route path='/quote' element={<GetQuote/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;