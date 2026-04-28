import './App.css';
import { useState } from 'react';



// Button component that displays a value and handles click events

function Square({Value, onSquareClick}){
    return(
        <button 
            className="button" 
            onClick={onSquareClick}
            >
             {Value}
        </button>
    );
}


// Main board component that uses Square components to build the grid,
// displays values on the board, and determines the winner.

function Board({xIsNext, Squares, onPlay}){ 

    function handleClick(i){
        if(Squares[i] || CalculateWinner(Squares)){
            return;
        }

        const nextSquare=Squares.slice();
        if(xIsNext){
            nextSquare[i]="x";
        }else{
            nextSquare[i]="o";
        }
        onPlay(nextSquare);
    }
         const Winner = CalculateWinner(Squares);
        let status;
        if(Winner){
            status="Winner: " + Winner;
        }else{
            status="Next Player: " + (xIsNext ? "X" : "O");
        }
    
    
    return(
    <>
    <div className="status">{status}</div>
    <div className="board">
    <div className="board-row">
        <Square Value={Squares[0]} onSquareClick={ ()=> handleClick(0)}/>
        <Square Value={Squares[1]} onSquareClick={ ()=> handleClick(1)}/>
        <Square Value={Squares[2]} onSquareClick={ ()=> handleClick(2)}/>
    </div>

    <div className="board-row">
        <Square Value={Squares[3]} onSquareClick={ ()=> handleClick(3)}/>
        <Square Value={Squares[4]} onSquareClick={ ()=> handleClick(4)}/>
        <Square Value={Squares[5]} onSquareClick={ ()=> handleClick(5)}/>
    </div>

    <div className="board-row">
        <Square Value={Squares[6]} onSquareClick={ ()=> handleClick(6)}/>
        <Square Value={Squares[7]} onSquareClick={ ()=> handleClick(7)}/>
        <Square Value={Squares[8]} onSquareClick={ ()=> handleClick(8)}/>
    </div>

    </div>
    </>
);
}



// Checks winning conditions and returns the winner's symbol.

function CalculateWinner(Squares){
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    for(let i=0;i<lines.length;i++){
        const [a, b, c] = lines[i];
        if(Squares[a]&&Squares[a]===Squares[b]&&Squares[a]===Squares[c]){
            return Squares[a];
        }
    }
    return null;
}




// Main game component that renders the Board component
// and keeps track of move history.
export default function Game(){
    
    const [history, setHistory] = useState([Array(9).fill(null)]);
     const [currentMove, setCurrentMove] = useState(0);
     const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove];


    function handePlay(nextSquare){
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquare];
        setHistory(nextHistory);
        setCurrentMove(nextHistory.length - 1);
    }

     function jumpTo(nextMove) {
        setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });


    return(
    <div className="game">
        <div className="board-full">    
            <Board xIsNext={xIsNext} Squares={currentSquares} onPlay={handePlay}/>
        </div>
        <div className="game-info">
            <ol>{moves}</ol>
        </div>
    </div>
    );
}
