import NUmberSelector from "./NUmberSelector";
import Rolldice from "./Rolldice";
import TotalScore from "./TotalScore";
import styled from "styled-components"
import Rules from "./Rules";
import { useState } from "react";
import { Button } from "../styled/Button";


const Gameplay = () => {

  const [score , setScore]= useState(0);
  const [selacted, setSelacted]= useState();
  const [currentDice, setCurrentDice]= useState(1);
  const [error , setError]= useState("")
  const [showRules , setShowRules] = useState(false);



  const generateRandomNumber =(min , max) =>{
    return  Math.floor(Math.random() * (max - min) + min);
  }
  const roleDice = ()=>{

    if (!selacted){
     setError("You have not selected any number");
      return;
      } 
     
    const randomNumber = generateRandomNumber (1,7);
    setCurrentDice(prev => randomNumber);

    if (selacted === randomNumber){
      setScore((prev) => prev + randomNumber);

    }else {
      setScore((prev) => prev - 2);
    }
     setSelacted(undefined)

  };
  const resetScore = () =>{
    setScore(0);
  }
  return (
  <MainContainer>
   <div className="top_section">
    <TotalScore 
     score={score}
    />
    <NUmberSelector 
    setError={setError}
    error={ error}
    selacted ={selacted} 
    setSelacted={setSelacted}
    
    />
   </div>
   <Rolldice currentDice={currentDice} 
     roleDice={roleDice}
   />
   <div className="btns">
    <Button className="Outline" 
    onClick={resetScore}
    >Reset Score</Button>
     <Button
     onClick={()=>setShowRules((prev)=> !prev)}
     >{showRules ? "hide" : "Show"} Rules</Button>
    
   </div>
   {
    showRules &&
    <Rules />
   }
  </MainContainer>
  );
}

export default Gameplay;

const MainContainer = styled.main`
padding-top: 30px;
   .top_section{
    display: flex;
    justify-content: space-around;
    align-items: end;
   }
   .btns{
    margin-top:40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap:10px;
    
   }
   .Outline{
    background-color : white;
    border: 1px solid black;
    color : black

    
   }
`;