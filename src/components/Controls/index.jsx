import React from "react";

const Controls = ({ setStart, setDuration }) => {
  const changeStart = (e) => {
    setStart(e.target.value);
  };
  const changeDuration = (e) => {
    setDuration(e.target.value);
  };

  return (
    <div>
      <input type="number" placeholder="Start at" onChange={changeStart} />
      <input type="number" placeholder="Duration" onChange={changeDuration} />
    </div>
  );
};

export default Controls;
