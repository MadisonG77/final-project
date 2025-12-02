import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function SimpleTrivia() {
  const trivia = [
   { question: "What is NOT a common type of orchid growth habit? ", answer: "Subterranean" },
    { question: "Which famous scientist studied orchids extensively?", answer: "Charles Darwin" },
    { question: "What is the structure in the center of an orchid flower?", answer: "Column" },
    { question: "Which part of an orchid has striking colors?", answer: "Sepal" },
    { question: "Vanilla flavoring comes from which orchid species?", answer: "Vanilla planifolia" },
    { question: "Which insect is a common pollinator of orchids?", answer: "Honeybee" },
    { question: "What is the practice of encouraging an orchid to flower again?", answer: "Orchid reblooming" },
    { question: "What is the largest known family of flowering plants?", answer: "Asteraceae" },
    { question: "What is the scientific family name of orchids?", answer: "Orchidaceae" },
  ];

  const [index, setIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  function showNext() {
    if (index < trivia.length - 1) {
      setIndex(index + 1);
      setIsFlipped(false);
    }
  }

  return (
    <div className="app-center">
  <div className="title-block">
    <div className="heart-emoji" style={{ top: "10%", left: "6%" }}>🩷</div>
<div className="heart-emoji" style={{ top: "10%", left: "90%" }}>🩷</div>
<div className="heart-emoji" style={{ top: "90%", left: "6%" }}>🩷</div>
<div className="heart-emoji" style={{ top: "90%", left: "6%" }}>🩷</div>
<div className="heart-emoji" style={{ top: "90%", left: "90%" }}>🩷</div>
      <h1 className="title">Exotic Orchid Trivia</h1>


      {!started && (

        <div className="start-card">
          <p className="start-title">Start Here</p>
          <p className="start-text">Click the arrow to begin.</p>
          <button className="next-arrow" onClick={() => setStarted(true)}>➜</button>
        </div>
      )}

      {started && (
        <div className="card-wrapper">

          <div
            className={`flip-card ${isFlipped ? "flipped" : ""}`}
            onClick={() => setIsFlipped(!isFlipped)} >

          
            <div className="flip-card-front">
              <p className="question">Q: {trivia[index].question}</p>
              <p className="flip-hint">(click to flip)</p>
            </div>

          
            <div className="flip-card-back">
              <p className="answer">A: {trivia[index].answer}</p>
              <p className="flip-hint">(click to flip back)</p>
            </div>

          </div>

          <button className="next-button" onClick={showNext}>Next ➜</button>

        </div>
      )}
    </div>
    </div>
  );
}

export default SimpleTrivia;


