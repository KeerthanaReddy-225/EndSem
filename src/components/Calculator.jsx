import React, { useState,useEffect } from 'react'


const Calculator = () => {
    const[value,setValue]=useState('');
  return (
    <div style={{textAlign:"center"}}>
        <h1 style={{background:"grey"}}>Basic casio Application</h1>
      <form action=""style={{ 
            display: "inline-block", 
            padding: "20px", 
            border: "3px solid black", 
            borderRadius: "10px", 
            backgroundColor: "#f8f8f8",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)" 
          }}>

        <div>
            <input type="text" value={value}/>
        </div>

        <div>
          
            <input style={{background:"red"}} type="button" value="AC" onClick={e=>setValue('')}/>&nbsp;
            <input style={{background:"blue"}} type="button" value="DEL" onClick={e=>setValue(value.slice(0,-1))}/>&nbsp;
            <input type="button" value="."   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="/"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            

        </div>
        <div>
            <input type="button" value="7"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="8"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="9"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="*"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
        </div>
        <div>
            <input type="button" value="4"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="5"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="6"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
             <input type="button" value="+"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            
        </div>
        <div>
            <input type="button" value="1"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="2"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="3"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
             <input type="button" value="-"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            
        </div>
        <div>
            <input type="button" value="0"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="00"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
            <input type="button" value="000"   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
             <input type="button" value="="   onClick={e=>setValue(value + e.target.value)}/>&nbsp;
        </div>

      </form>
    </div>
  )
}

export default Calculator
