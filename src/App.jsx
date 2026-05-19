import React, { useState } from 'react';
import './App.css';


const pipPositions ={
  1:['center'],
  2:['top-left', 'bottom-right'],
  3:['top-left', 'center', 'bottom-right'],
  4:['top-left', 'top-right', 'bottom-left', 'bottom-right'],
  5:['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
  6:['top-left', 'top-right', 'center-left', 'center-right', 'bottom-left', 'bottom-right'],
}

const Dice = ({ number, rolling }) => {
  const pips = pipPositions[number] || [];

  return (
    <div className={`dice ${rolling ? 'rolling' : ''}`}>
      {pips.map((position, index) => (
        <div key={index} className={`pip ${position}`}></div>
      ))}
    </div>
  );
};



const getRandomDiceNumber = () => {
  return Math.floor(Math.random() * 6) + 1;
}

const App = () => {
   const [ playerDice , setPlayerDice] = useState(1);
   const [ computerDice , setComputerDice] = useState(1);
   const [playerScore, setPlayerScore] = useState(0);
    const [computerScore, setComputerScore] = useState(0);
    const [ resultMessage, setResultMessage] = useState('');
    const [rolling, setRolling] = useState(false);
  

  const rollDice = () => {
    if(rolling) return;
    setRolling(true);
    setResultMessage('');



    setTimeout(() => {
      const newPlayerDice = getRandomDiceNumber();
      const newComputerDice = getRandomDiceNumber();

      setPlayerDice(newPlayerDice);
      setComputerDice(newComputerDice);


      if(newPlayerDice > newComputerDice){
        setPlayerScore((prev) => prev + 1);
        setResultMessage('Você venceu!');
      }else if(newPlayerDice < newComputerDice){
        setComputerScore((prev) => prev + 1);
        setResultMessage('Computador venceu!');
      }else{
        setResultMessage('Empate!');
      }
      setRolling(false);
    },1000)
  }

  const resetGame = () => {
    setPlayerScore(0);
    setComputerScore(0);
    setPlayerDice(1);
    setComputerDice(1);
    setResultMessage('');
    setRolling(false);
  }


  return (
    <div className="game">
      <h1>Jogo de Dados</h1>

      <div className="scoreboard">
        <div>
          <h2>Jogador</h2>
          <Dice number={playerDice} rolling={rolling} />
          <p>Pontuação: {playerScore}</p>
        </div>



        <div>
          <h2>Computador</h2>
          <Dice number={computerDice} rolling={rolling} />
          <p>Pontuação: {computerScore}</p>
        </div>
      </div>

    <button onClick={rollDice} disabled={rolling} className='roll-button'>
      {rolling ? 'Lançando...' : 'Lançar Dados'}
    </button>
    {resultMessage && <p className='result-message'>{resultMessage}</p>}

    <button onClick={resetGame} className='reset-button'>Reiniciar Jogo</button>
   





    </div>
  )



}

export default App;