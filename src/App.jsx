import { useState } from "react";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clearInput = () => setInput("");

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray">
      
      <div className="bg-gray-900 p-6 rounded-2xl shadow-2xl border border-white-500 w-80">
        
        <h1 className="text-gray-500 text-center mb-4 font-bold text-xl tracking-widest">
          SIMPLE CALCULATOR
        </h1>

        <input
          type="text"
          value={input}
          readOnly
          className="w-full mb-4 p-3 text-right text-gray-400 bg-black border border-red-500 rounded-lg text-xl shadow-inner"
        />

        <div className="grid grid-cols-4 gap-3">
          <button onClick={clearInput} className="btn bg-gray-600 col-span-2">C</button>
          <button onClick={() => handleClick("/")} className="btn op">/</button>
          <button onClick={() => handleClick("*")} className="btn op">*</button>

          <button onClick={() => handleClick("7")} className="btn">7</button>
          <button onClick={() => handleClick("8")} className="btn">8</button>
          <button onClick={() => handleClick("9")} className="btn">9</button>
          <button onClick={() => handleClick("-")} className="btn op">-</button>

          <button onClick={() => handleClick("4")} className="btn">4</button>
          <button onClick={() => handleClick("5")} className="btn">5</button>
          <button onClick={() => handleClick("6")} className="btn">6</button>
          <button onClick={() => handleClick("+")} className="btn op">+</button>

          <button onClick={() => handleClick("1")} className="btn">1</button>
          <button onClick={() => handleClick("2")} className="btn">2</button>
          <button onClick={() => handleClick("3")} className="btn">3</button>
          <button onClick={calculate} className="btn equal row-span-2">=</button>

          <button onClick={() => handleClick("0")} className="btn col-span-2">0</button>
          <button onClick={() => handleClick(".")} className="btn">.</button>
        </div>
      </div>
    </div>
  );
}

export default App;