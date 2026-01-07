import "./App.css";
import Navbar from "./components/Navbar";
import TextArea from './components/TextArea'
function App() {
  return (
    <>
      <Navbar title = "text Utils"  about="about textUtils" />
      <div className="container my-4">
      <TextArea heading= "Enter a text to analysise below "/>
      </div>
    </>
  );
}

export default App;
