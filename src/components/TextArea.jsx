import React, {useState} from 'react'

  

export default function TextArea(props) {
  const handleUpClick = () => {
    // console.log("uppercase clicked");
    let newText = text.toUpperCase();
    setText(newText)
  }

    const handleLoClick = () => {
    // console.log("Lowercase clicked");
    let newText = text.toLowerCase();
    setText(newText)
  }

      const handleClClick = () => {
    // console.log("Lowercase clicked");
    let newText = " ";
    setText(newText)
  }

    const handleOnChange = (event) => {
    console.log("on change");
    setText(event.target.value);
  }
  const [text, setText] = useState(''); 
    // setText("new text");
  return (
    <>
    <h1>{props.heading}</h1>
    <div className="mb-3">
  <textarea className="form-control"   value ={text} onChange={handleOnChange} id="exampleFormControlTextarea1" rows="8"  ></textarea>
</div>
 <div className="container">
  <button className="btn btn-primary" onClick={handleUpClick}>Convert to Uppercase</button>

   <button className="btn btn-primary mx-3" onClick={handleLoClick}>Convert to LowerCase</button>

      <button className="btn btn-primary mx-3" onClick={handleClClick}>Clear Text</button>
 </div>
 <div className="container my-4">
    <h1>Your Text Summary</h1>
    <p>{text.split(" ").length} words and {text.length} characters</p>
     <p>{0.008 * text.split(" ").length } Minutes to read</p>
    <h4>Preview : <br></br> {text} </h4>
    </div>
</>
  )
}
