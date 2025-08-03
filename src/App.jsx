import { useCallback, useState, useEffect, useRef } from 'react';

function App() {
  const [length, setLength] = useState(12);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');
  const [copyText, setCopyText] = useState('Copy');

  // useRef hook to reference the password input
  const passwordRef = useRef(null);

  // Memoized password generator function
  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    // Bug Fix: Use the state variable 'numberAllowed' instead of 'length'
    if (numberAllowed) str += '0123456789';
    if (charAllowed) str += '!@#$%^&*(){}[]~`';

    for (let i = 0; i < length; i++) {
      // Bug Fix: Corrected the math to prevent out-of-bounds index
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
    setCopyText('Copy'); // Reset button text on new password
  }, [length, numberAllowed, charAllowed]); // Bug Fix: Removed setPassword from dependencies

  // Memoized copy to clipboard function
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select(); // Selects the text for user feedback
    window.navigator.clipboard.writeText(password);
    setCopyText('Copied!');
  }, [password]);

  // useEffect to regenerate password when dependencies change
  useEffect(() => {
    passwordGenerator();
    // Bug Fix: Corrected the dependency array
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="w-full h-screen bg-gray-900 flex justify-center items-center">
      <div className="w-full max-w-lg mx-auto shadow-2xl rounded-2xl p-6 md:p-8 my-8 text-white bg-gray-800 bg-opacity-80 backdrop-blur-sm border border-gray-700">
        <h1 className="text-3xl font-bold text-center mb-6">Password Generator</h1>

        {/* Password Display and Copy Button */}
        <div className="flex shadow rounded-lg overflow-hidden mb-6">
          <input
            type="text"
            value={password}
            placeholder="Password"
            className="outline-none w-full py-3 px-4 bg-gray-900 text-lg"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className={`outline-none text-white px-4 py-2 shrink-0 transition-colors duration-300 font-semibold ${
              copyText === 'Copy' ? 'bg-teal-600 hover:bg-teal-700' : 'bg-green-600'
            }`}
          >
            {copyText}
          </button>
        </div>

        {/* Controls Section */}
        <div className="flex flex-col md:flex-row text-sm gap-y-4 md:gap-x-4">
          {/* Length Slider */}
          <div className="flex items-center gap-x-2 flex-grow">
            <input
              type="range"
              value={length}
              min={6}
              max={100}
              className="cursor-pointer w-full"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label className="font-semibold text-lg whitespace-nowrap">Length: {length}</label>
          </div>

          {/* Checkboxes */}
          <div className="flex items-center gap-x-2">
            <input
              type="checkbox"
              id="number-input"
              checked={numberAllowed}
              className="w-4 h-4"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="number-input" className="text-lg">Numbers</label>
          </div>
          <div className="flex items-center gap-x-2">
            <input
              type="checkbox"
              id="character-input"
              checked={charAllowed}
              className="w-4 h-4"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="character-input" className="text-lg">Symbols</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;