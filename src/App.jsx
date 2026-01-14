import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RecipeFinder from './RecipeFinder.jsx'

function App() {

  return (
    <>
    <h1 style={{ color: "red", textAlign: "center", width: "100%" }}>RECIPE FINDER</h1>
    <RecipeFinder></RecipeFinder>
    </>
    
  )
}

export default App
