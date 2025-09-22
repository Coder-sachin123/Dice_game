import { useState } from 'react'

import './App.css'
import StartGame from './Components/StartGame'
import Gameplay from './Components/Gameplay';


function App() {
  const [isGameStarted, setIsGameStarted]= useState(false);
  const toggale=()=>{
   setIsGameStarted((prv) => !prv);
  }
  
  return (
    <>
    
    { isGameStarted ? <Gameplay /> :  <StartGame toggle={toggale} />} 
    
  
      
    </ >
  )
}

export default App;
