import React,{useState}from 'react'


export default function TextForm(props) {
  const handleUpClick=()=>{
    //console.log("Uppercase was clicked");
    let newText=text.toUpperCase();
    setText(newText)
    props.showAlert("Converted to Uppercase.","success")
    }

  const handleLoClick=()=>{
    //console.log("Uppercase was clicked");
    let newText=text.toLowerCase();
    setText(newText)
    props.showAlert("Converted to Lowercase.","success")
    }

    const handleClearClick=()=>{
    let newText="";
    setText(newText)
    props.showAlert("Clear text.","success")
    }

  const handleOnchange=(event)=>{
    //console.log("onchange");
    setText(event.target.value);
  }  

  const handlespace=() =>{
    let newText =text.split(/[ ]+/);
    setText(newText.join(" "))
    props.showAlert("Extra space remove.","success")

  }
  const handlecopytext=() =>{
    var text=document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
  }
 

  const [text, setText] = useState('Enter text here');
  

  return (
    <>
    <div className='container' style={{color: props.mode==='dark'?'white':'#042743'}}>     
        <h1>{props.heading}</h1>
        <div className="mb-3">
            <textarea className="form-control" value={text} onChange={handleOnchange} style={{backgroundColor: props.mode==='dark'?'grey':'white',
              color:props.mode==='dark'?'white':'#042743'}} id="myBox" rows="8" cols="90"></textarea>
        </div>
        <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert To Uppercase</button>
        <button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert To Lowercase</button>
        <button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear Text</button>
        <button className="btn btn-primary mx-2" onClick={handlespace}>Remove Extra spaces</button>
        <button className="btn btn-primary mx-2" onClick={handlecopytext}>Copy Text</button>
    </div>

    <div className="container my-3" style={{color: props.mode==='dark'?'white':'#042743'}}>
      <h1>Your text summary</h1>
      <p>{text.trim() === "" ? 0 : text.trim().split(/\s+/).length} <b>words</b> and {text.length} <b>Characters With Space </b>and {text.split('').filter(char => char !== ' ').length}<b> Characters Without Space</b></p>
      <p>{0.008 * text.split(" ").length}Minutes Read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
    </div>
    </>
  )
}
