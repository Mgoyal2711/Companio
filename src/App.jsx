import React from 'react'
import { useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Body from './Components/Body'
import Aboutus from './Components/Aboutus'
// import Logo from '../assets/Logo.png'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Body/>
      <Aboutus/>
    </>
  )
}

export default App
