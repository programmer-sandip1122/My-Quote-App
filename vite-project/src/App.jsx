
import React, { useState } from 'react'
import './app.css'

const App = () => {
  const [para, setPara] = useState("click the button for golden words")

  const quotes = [
    "Be yourself.",
    "Never give up.",
    "Stay positive.",
    "Work hard.",
    "Dream big.",
    "Stay focused.",
    "Keep learning.",
    "Be kind.",
    "Stay strong.",
    "Believe in yourself.",
    "Push your limits.",
    "Never stop trying.",
    "Be fearless.",
    "Stay humble.",
    "Think positive.",
    "Act smart.",
    "Be patient.",
    "Stay motivated.",
    "Chase your dreams.",
    "Work smart.",
    "Stay calm.",
    "Be confident.",
    "Stay happy.",
    "Keep going.",
    "Don’t quit.",
    "Be creative.",
    "Stay inspired.",
    "Be honest.",
    "Stay active.",
    "Work harder.",
    "Be brave.",
    "Stay curious.",
    "Keep growing.",
    "Be grateful.",
    "Stay disciplined.",
    "Focus on goals.",
    "Be powerful.",
    "Stay energetic.",
    "Keep smiling.",
    "Be unique.",
    "Stay sharp.",
    "Think big.",
    "Be bold.",
    "Stay positive always.",
    "Work consistently.",
    "Be helpful.",
    "Stay committed.",
    "Keep improving.",
    "Be responsible.",
    "Stay determined.",
    "Work daily.",
    "Be respectful.",
    "Stay confident always.",
    "Keep pushing.",
    "Be successful.",
    "Stay wise.",
    "Work with passion.",
    "Be friendly.",
    "Stay motivated always.",
    "Keep dreaming.",
    "Be focused always.",
    "Stay inspired always.",
    "Work with dedication.",
    "Be smart.",
    "Stay balanced.",
    "Keep learning always.",
    "Be fearless always.",
    "Stay powerful.",
    "Work on yourself.",
    "Be strong always.",
    "Stay kind always.",
    "Keep believing.",
    "Be disciplined always.",
    "Stay happy always.",
    "Work with purpose.",
    "Be creative always.",
    "Stay curious always.",
    "Keep achieving.",
    "Be positive always.",
    "Stay active always.",
    "Work hard always.",
    "Be confident always.",
    "Stay committed always.",
    "Keep improving always.",
    "Be patient always.",
    "Stay determined always.",
    "Work smart always.",
    "Be respectful always.",
    "Stay inspired daily.",
    "Keep growing always.",
    "Be bold always.",
    "Stay focused always.",
    "Work consistently always.",
    "Be unique always.",
    "Stay strong always.",
    "Keep moving forward.",
    "Be great."
  ];
  const result = () => {
    const random = Math.floor(Math.random() * quotes.length)
    setPara(quotes[random])
  }
  return (
    <>
      <h1>Random Quote Generator</h1>
      <h2>{para}</h2>

      <div className="btn">
        <button onClick={result}>click!</button>
      </div>

    </>
  )
}

export default App
