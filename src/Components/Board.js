import React, { useState, useEffect } from 'react';
import Card from './Card';
import jsLogo from '../Assets/JS.png';
import reactLogo from '../Assets/react.png';
import pythonLogo from '../Assets/Python.png';
import wildLogo from '../Assets/wild.png';
import trapLogo from '../Assets/Trap.png';
import './Board.css';

const cardImages = [
  { src: jsLogo, type: 'regular', matched: false },
  { src: reactLogo, type: 'regular', matched: false },
  { src: pythonLogo, type: 'regular', matched: false },
  { src: wildLogo, type: 'wild', matched: false },
  { src: trapLogo, type: 'trap', matched: false },
];

function Board() {
  const [cards, setCards] = useState([]);
  const [firstChoice, setFirstChoice] = useState(null);
  const [secondChoice, setSecondChoice] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [matchCount, setMatchCount] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);

  // Shuffle cards
  const shuffleCards = () => {
    const shuffled = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map(card => ({ ...card, id: Math.random(), matched: false }));

    setFirstChoice(null);
    setSecondChoice(null);
    setMatchCount(0);
    setScore(0);
    setTimeLeft(60);
    setCards(shuffled);
  };

  // Handle Card Choice
  const handleChoice = (card) => {
    firstChoice ? setSecondChoice(card) : setFirstChoice(card);
  };

  // Compare Selected Cards Logic
  useEffect(() => {
    if (firstChoice && secondChoice) {
      setDisabled(true);

      if (firstChoice.type === 'trap' || secondChoice.type === 'trap') {
        // Trap Card ➜ Flip all matched cards face down
        setCards(prevCards => prevCards.map(card => ({ ...card, matched: false })));
        resetTurn();
        return;
      }

      if (
        firstChoice.type === 'wild' ||
        secondChoice.type === 'wild' ||
        firstChoice.src === secondChoice.src
      ) {
        // Match Found
        setCards(prevCards => {
          return prevCards.map(card => {
            if (card.src === firstChoice.src || card.src === secondChoice.src || card.type === 'wild') {
              return { ...card, matched: true };
            } else {
              return card;
            }
          });
        });
        setMatchCount(prev => prev + 1);
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [firstChoice, secondChoice]);

  const resetTurn = () => {
    setFirstChoice(null);
    setSecondChoice(null);
    setDisabled(false);
  };

  // Countdown Timer
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  // Score Calculation
  useEffect(() => {
    setScore((matchCount * 100) - (matchCount * 20));
  }, [matchCount]);

  // Initialize Game
  useEffect(() => {
    shuffleCards();
  }, []);

  return (
    <div>
      <h1>Memory Card Game</h1>
      <h2>Time Remaining: {timeLeft}s</h2>
      <h2>Score: {score}</h2>
      <button onClick={shuffleCards}>Restart Game</button>
      <div className="card-grid">
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            handleChoice={handleChoice}
            flipped={card === firstChoice || card === secondChoice || card.matched}
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
}

export default Board;
