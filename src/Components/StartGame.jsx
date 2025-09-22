
import styled from "styled-components"
const StartGame = ({toggle}) => {
  return (
    <Container>
      <div>
        <img src="\images\dices 1.png" alt="dice logo"/>
      </div>
        <div className="content">
            <h1>DICE GAME</h1>
             <Button onClick={toggle}>PLAY NOW</Button>

        </div>
    </Container>
  )
}

export default StartGame
const Container = styled.div`
    max-width: 1180px;
    display: flex;
    height: 100vh;
    margin: 0 auto;
    align-items: center;

    .content{
      h1{
        font-size:96px;
        white-space:nowrap;
      }
    }
`;
const Button = styled.button`
 color: white;
 background-color: #000000;
 border-radius:5px;
 min-width: 150px;
 height: 30px;
 border: none;
 font-size:13px;
  border: 1px solid #000000;
  
   transition: 0.3s background ease-in;
  cursor: pointer;
&:hover{
  background-color:white;
  border: 1px solid #000000;
  color:#000000;
  transition: 0.3s background ease-in;
  
}
`;