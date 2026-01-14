import react , {useState } from 'react'
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {
  const [mode , setmode] = useState ('light'); //whether dark mode is enabled or not
  const [alert, setAlert] = useState(null);
  const showAlert = (message , type) =>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert (null);
    }, 1500);
  }
  const togglemode = () =>{
    if(mode === 'dark'){
      setmode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled" , "success");
    }
    else{ 
      setmode('dark');
      document.body.style.backgroundColor = '#05355cff';
      showAlert("Dark mode has been enabled" , "success");
      }
    }
    return(
    <>
    <Router>
   <Navbar title="Textutils " mode={mode} togglemode={togglemode} />
   <Alert alert={alert}/>
   <div className="container my-3">
      <Routes>
          <Route path="/about" element={<About />}/>
          <Route path="/" element={<TextForm showAlert={showAlert} heading="Enter your text here" mode={mode}/>}/>
      </Routes>

   </div>
    </Router>
    </>
    )
};


export default App;
