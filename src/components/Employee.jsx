import React, { useState } from 'react'




export default function Employee() {
  const [name, setName] = useState('NO Name')

    let btnClick = function (event) {
        event.preventDefault();
        alert('Button Clicked')
    }

  let onChangeName = function (event) {
    // don't prevent default for input change - just update state
    setName(event.target.value)
  }


  return (
    <div>
      <h1>Employee Component</h1>
      <button onClick={(e) => btnClick(e)}>Show Alert</button>
        <p>Name: {name}</p>
        <input 
            type="text" 
            name="txtName" 
            placeholder="Enter Name" 
            onChange={(e) => onChangeName(e)} />
    </div>
  )
}
