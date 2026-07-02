import { letters } from './helper/letters';
import './App.css'
import { HangImage } from './components/HangImage';
import { useEffect, useState } from 'react';
import { getWord } from './helper/getWord';

function App() {

  const [word,setWord] = useState(getWord  ())
  const [hiddenWord, setHiddenWord] = useState('_ '.repeat(word.length))
  const [attempts, setAttempts] = useState(0);
  const [lose, setlose] = useState(false);
  const [won, setWon] = useState(false);


  //Determinar si la persona perdio
  useEffect(() => {
    if (attempts >= 9) {
      setlose(true);
    }
  }, [attempts])

  useEffect(() => {

    const currentHiddenWord = hiddenWord.split('').join('');
    if (currentHiddenWord === word) {
      setWon(true);
    }

  }, [hiddenWord])

  const newGame = ()=>{
    
    const newWord =getWord();
    setWord(newWord);
    setHiddenWord('_ '.repeat(newWord.length));
    setAttempts(0);
    setlose(false);
    setWon(false);
  }

  const checkLetter = (letter: string) => {

    if (!lose) return;

    if (!word.includes(letter)) {
      setAttempts(Math.min(attempts + 1, 9))
      return;
    };
    const hiddenWordArray = hiddenWord.split(' ');
    for (let i = 0; i < word.length; i++) {

      if (word[i] === letter) {
        hiddenWordArray[i] = letter;
      }
    }
    setHiddenWord(hiddenWordArray.join(' '))

  }

  return (
    <div className='App'>
      { /* Imagenes*/}
      <HangImage imageNumber={attempts}></HangImage>
      { /* Palabra Oculta*/}
      <h3> {hiddenWord}</h3>
      { /* Contando de Intentos*/}
      <h3> Intentos: {attempts}</h3>
      {
        (lose) ? <h2>Perdio {word}</h2> : ''

      }
      {
        (won) ? <h2>Felicidaes,usted Gano</h2> : ''

      }
      { /* Botones de Letras*/}
      {
        letters.map((letters) => (
          <button
            onClick={() => checkLetter(letters)}
            key={letters}>{letters}</button>
        ))
      }

      <br/> <br/>
      <button onClick={newGame}>Nuevo Juego</button>
    </div>
  )

}

export default App
