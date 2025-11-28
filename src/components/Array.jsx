import React, { useState } from 'react';

const Arr = () => {
  const [emp, setEmp] = useState([
    { eid: 2546, ename: 'keer' },
    { eid: 2545, ename: 'keeru' },
    { eid: 2156, ename: 'keeruu' }
  ]);

  // Add a new employee
  const handleAdd = () => {
    const newEmp = {
      eid: Math.floor(Math.random() * 10000), // Random ID
      ename: `NewEmp${emp.length + 1}`
    };
    setEmp([...emp, newEmp]);
  };

  // Delete employee by index
  const handleDelete = (index) => {
    const updatedEmp = emp.filter((_, i) => i !== index);
    setEmp(updatedEmp);
  };

  return (
    <div>
      <h2>Employee List</h2>
      <button onClick={handleAdd}>Add Employee</button>
      <table border={1} cellPadding={10} cellSpacing={10}>
        <thead>
          <tr>
            <th>eid</th>
            <th>ename</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {emp.map((element, index) => (
            <tr key={element.eid}>
              <td>{element.eid}</td>
              <td>{element.ename}</td>
              <td>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Arr;
