import React from "react";
import { useState } from "react";
import "./Description.css";

const Description = () => {
  const [text, setText] = useState("");
//   const hasLetter = /[A-Za-z]/.test(text);
  const [myStyle, setMyStyle] = useState({
    color: "black",
    backgroundColor: "white",
  });

const [btnText, setBtnText] = useState("Dark Mode");

  const toggleStyle = () => {
    if(myStyle.color === "black") {
        setMyStyle({
          color: "white",
          backgroundColor: "black",
        });
        setBtnText("Light Mode");
    } else {
        setMyStyle({
          color: "black",
          backgroundColor: "white",
        });
        setBtnText("Dark Mode");

    }
  };



    
    
  const handleUpperCase = () => {
    let newText = text.toUpperCase();
    setText(newText);
  };
  const handleOnChange = (event) => {
    setText(event.target.value);
  };
  const handleLowerCase = () => {
    let newText = text.toLowerCase();
    setText(newText);
  };
  const handleClear = () => {
    setText("");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Text copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy text: ", err);
      alert("Failed to copy text");
    }

    
  };
  return (
    <>
    <div className="container" style={myStyle}>
      <div className="text" style={myStyle}>
        <h2 className="heading" style={myStyle}>Description</h2>
        <textarea
            style={myStyle}
          className="textBox"
          id="box"
          value={text}
          onChange={handleOnChange}
          placeholder="write here..."
        ></textarea>
      </div>

    {/* style={myStyle} */}

      <div className="buttons" style={myStyle}>
        <button className="upBtn" onClick={handleUpperCase}style={myStyle}>
          uppercase
        </button>
        <button className="lowBtn" onClick={handleLowerCase}style={myStyle}>
          lowercase
        </button>
        <button className="clearBtn" onClick={handleClear}style={myStyle}>
          clear
        </button>
        <button
          className="copyBtn"
          style={myStyle}
        //   onClick={handleCopy}
        //   disabled={!hasLetter}
        //   style={{
        //     marginTop: 8,
        //     opacity: hasLetter ? 1 : 0.4,
        //     cursor: hasLetter ? "pointer" : "not-allowed",
        //   }}
        >
          Copy to Clipboard{" "}
        </button>

        <button className="modeBtn" onClick={toggleStyle}style={myStyle} >{btnText}</button>
      </div>
      </div>
    </>
  );
};

export default Description;
