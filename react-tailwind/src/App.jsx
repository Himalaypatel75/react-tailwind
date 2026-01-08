import { useState } from 'react'
import './App.css'



const Description = (props) => {
  console.log(props);
  return (

    <p className="read-the-docs"> 
      {props.text}
    </p>
  )
}

function App() {

  return (
    <>

    <Description text="this is my descriptions"/>
    <Description text="this is my description 2"/>
    </>
  )
}

export default App
