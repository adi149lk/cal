
import './App.css'
import Con from "./components/cantainer"
function App() {
  let num =[["1","2","3"],["4","5","6"],["7","8","9"],["0","+","-"],["*","/","="],["C","%"]];
  return(
    <>
    <Con nums={num}></Con>
    </>
  );

}

export default App
