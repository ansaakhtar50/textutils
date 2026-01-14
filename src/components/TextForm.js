import React, {useState} from 'react'


export default function TextForm(props) {
    const handleupclick = ()=>{
        setText(text.toUpperCase());
        props.showAlert("Converted to Uppercase!" , "success");
    }
    const handleonchange = (event)=>{
        setText(event.target.value); 
    }
    const handleclearclick = ()=>{
        setText("");
        props.showAlert("Text Cleared!" , "success");
    }
    const [text,setText]= useState("");
    return (
        <>
        <div className="container" style={{color: props.mode==='dark'?'white':'black' }}>
<div className="mb-3">
  <textarea className="form-control" value={text} onChange={handleonchange} style ={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'white':'black'}} id="textBox" rows="3"></textarea>
  <button className="btn btn-primary my-3" onClick = {handleupclick}> Convert to Uppercase</button>
  <button className="btn btn-primary my-3 mx-1" onClick = {handleclearclick}> Clear</button>
</div>
     </div>
     <div className="container my-4 "style={{color: props.mode==='dark'?'white':'black'}} >
        <h2>WORD COUNTER</h2>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p> {0.008 * text.length} minutes to read </p>
        <h2>Preview</h2>
        <p> {text.length>0?text:"Enter something in the textbox above to preview"} </p>
     </div>
    
    </>
  )
}
