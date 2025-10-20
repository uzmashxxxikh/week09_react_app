import logo from './logo.svg';
import './App.css';
import React, { Fragment } from 'react';
import Hello from './components/Hello';
import Student from './components/Student';
import Employee from './components/Employee';

function App() {
  let name = "Uzma Shaikh"
  let myStyle = {color:'blue', backgroundColor:'white'}

  return (
    <Fragment>
      <h1 style={{color:'red', backgroundColor:'yellow'}}>Uzma</h1>
      <h2 style={myStyle}>{name}</h2>
      <Hello />
      <Student sid="1" fnm="Jayden" lnm="Lewis" city="Toronto"/>
      <Employee />
    </Fragment>
  );
}


export default App;
