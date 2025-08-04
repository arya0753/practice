import React from "react";
import "./Practice.css";

const Practice = () => {
  const [count, setCount] = React.useState(0);
  const [myStyle, setMyStyle] = React.useState({
    color: "black",
    backgroundColor: "white",
  });

  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    if (count > 0) 
        setCount(count - 1);
  };
  const reset = () => {
    setCount(0);
  };
  return (
    <>
      <div className="App" style={myStyle}>
        <h1 className="counter"style={myStyle}> {count}</h1>
        <div className="btns"style={myStyle}>
          <button className="btn" onClick={increment}style={myStyle}>
          Increment
        </button>
        <button className="btn" onClick={decrement}style={myStyle}>
          Decrement
        </button>
        <button className="btn" onClick={reset}style={myStyle}>
          Reset
        </button>
        </div>
        
      </div>
    </>
  );
};

export default Practice;
