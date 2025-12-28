import React from 'react'
import { useState } from 'react';

export default function Home(props) {
    const [text, setText] = useState("please enter text here");
  return ( props.status === "active" &&
    <>
    <div className="p-4">
        <textarea
          className="form-control"
          placeholder="Leave a comment here"
          value={text}
          onChange={(e) => { setText(e.target.value) }}
          id="floatingTextarea2"
          style={{ height: 100 }}
        />
        <button className="btn btn-primary" onClick={() => {
          let newText = text.toUpperCase();
          setText(newText);
          props.showAlert("success", "Converted to Uppercase!");
        }}>Convert to Uppercase</button>
        <button className="btn btn-primary m-2" onClick={() => {
          let newText = text.toLowerCase();
          setText(newText);
          props.showAlert("success", "Converted to Lowercase!");
        }}>Convert to Lowercase</button>
        <button className="btn btn-primary m-2" onClick={() => {
          let newText = text
            .toLowerCase()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
          setText(newText);
            props.showAlert("success", "Converted to CamelCase!");
        }}>Convert to CamelCase</button>
        <button className="btn btn-primary m-2" onClick={() => {
          let newText = text.split(/[ ]+/);
          setText(newText.join(" "));
            props.showAlert("success", "Extra spaces removed!");
        }}>Remove Extra Space</button>
        <button className="btn btn-primary m-2" onClick={() => {
          navigator.clipboard.writeText(text);
          props.showAlert("success", "Text Copied to Clipboard!");
        }}>Copy Text</button>
        <p>count : {text.split(/[ ]+/).length} words {text.length} character</p>
      </div>
      <div className="p-4">
        <h3>Your Text Summary</h3>
        <p>{text}</p>
      </div>
    </>
  )
}
