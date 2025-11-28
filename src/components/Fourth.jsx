import React, { useState, useEffect } from 'react';

const Fourth = () => {
  const [x, setX] = useState(1000);
  const [str, setStr] = useState("my name is keerthana");
  const [bool, setBool] = useState(true);
  const [strArray, setStrArray] = useState([
    "React",
    "JavaScript",
    "Keerthana",
    "Frontend",
    "Hooks"
  ]);

  return (
    <div>
      <p>{x}</p>
      <p>{str}</p>
      <p>{str.slice(0, 4)}</p>
      <p>{JSON.stringify(bool)}</p>

      <ul>
        {strArray.map((item, index) => (
          <li key={index}>
            {item} — First 3 letters: {item.slice(0, 3)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Fourth;
