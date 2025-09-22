import styled from "styled-components"

const NUmberSelector = ({ setError,  error, selacted,  setSelacted}) => {
    const arrNumber =[1, 2,3,4,5,6];
    
    const numberSelectorHandler = (value) =>{
      setSelacted(value);
      setError("");
    }

  return (
    <NumberSelectorContainer>
      <p className="error">{ error}</p>
      <div className="flex">
        {arrNumber.map((value, i)=>(
            <Box 
             isSelcted={value === selacted}
            key={i} onClick={() =>numberSelectorHandler(value)}>
              {value}
            </Box>
        ))}
        </div>
        <p>Select Number</p>
    </NumberSelectorContainer>
  );
}

export default NUmberSelector ;

const NumberSelectorContainer = styled.div`
 display: flex;
 flex-direction: column;
 align-items:  end;
 .error{
  color:red;
 }
   .flex{
    display: flex;
    gap: 24px;
   }
   p{
    font-size: 24px;
    font-weight: 700px;
   }

`;
const Box = styled.div`
    height: 72px;
    width:72px;
    border: 1px solid black;
    display: grid;
    place-items: center;
    font-size: 24px;
    font-weight: 700;
    background-color: ${(props) => (props.isSelcted ? "black" : "white")};
    color: ${(props) => ( !props.isSelcted ? "black" : "white")};
   
`