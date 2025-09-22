import styled from "styled-components";


const Rolldice = ({
  currentDice ,roleDice
}) => {
  

  

  return (
    <DiceContainer>
      <div className="dice" onClick={roleDice}>
      <img src={`/images/Dice/dice_${currentDice}.png`} alt={`Dice ${currentDice}`} />
      </div>
      <p>Click on Dice to roll</p>
    </DiceContainer>
  );

}

export default Rolldice;
const DiceContainer = styled.div`
   display: flex;
    flex-direction: column;
    align-items: center;
   margin-top: 48px;

   .dice{
    cursor: pointer;
   }
   p{
    font-weight: 500;
   }
   
`;