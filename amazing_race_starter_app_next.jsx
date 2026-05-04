// =============================
// SETUP INSTRUCTIONS (READ FIRST)
// =============================
// 1. npx create-next-app@latest amazing-race-app
// 2. Replace /app/page.js with this file
// 3. npm run dev

'use client';

import { useState, useEffect } from 'react';

const clues = [
  {
    id: 1,
    riddle: "I sell slices but I'm not a fraction. Teens gather here for satisfaction.",
    answers: ['pizza', 'pizza shop'],
  },
  {
    id: 2,
    riddle: 'Books and silence fill my space, come inside and find your place.',
    answers: ['library'],
  },
  {
    id: 3,
    riddle: 'You come here to sweat and play, lifting weights or shooting away.',
    answers: ['gym'],
  },
  {
    id: 4,
    riddle: 'Cars line up, gas they take, fill it up before a long break.',
    answers: ['gas station'],
  },
  {
    id: 5,
    riddle: 'Fresh and cold, a treat so sweet, flavors spinning, hard to beat.',
    answers: ['ice cream', 'ice cream shop'],
  },
];

export default function Home() {
  const [team, setTeam] = useState(null);
  const [currentClue, setCurrentClue] = useState(1);
  const [input, setInput] = useState('');
  const [showFinal, setShowFinal] = useState(false);

  useEffect(() => {
    const savedTeam = localStorage.getItem('team');
    const savedClue = localStorage.getItem('clue');

    if (savedTeam) setTeam(savedTeam);
    if (savedClue) setCurrentClue(Number(savedClue));
  }, []);

  const selectTeam = (teamName) => {
    setTeam(teamName);
    localStorage.setItem('team', teamName);
  };

  const handleSubmit = () => {
    const clue = clues.find((c) => c.id === currentClue);

    const isCorrect = clue.answers.some(
      (ans) => ans.toLowerCase() === input.trim().toLowerCase()
    );

    if (isCorrect) {
      if (currentClue === 5) {
        setShowFinal(true);
      } else {
        const next = currentClue + 1;
        setCurrentClue(next);
        localStorage.setItem('clue', next);
        setInput('');
      }
    } else {
      alert('Try again 👀');
    }
  };

  const resetGame = () => {
    localStorage.clear();
    setTeam(null);
    setCurrentClue(1);
    setShowFinal(false);
  };

  if (!team) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-200 to-blue-600 text-white">
        <h1 className="text-3xl font-bold mb-6">What team are you on?</h1>
        <div className="flex gap-4">
          <button
            onClick={() => selectTeam('Green')}
            className="px-6 py-3 bg-green-500 rounded-2xl shadow-lg"
          >
            Green
          </button>
          <button
            onClick={() => selectTeam('Blue')}
            className="px-6 py-3 bg-blue-800 rounded-2xl shadow-lg"
          >
            Blue
          </button>
        </div>
      </div>
    );
  }

  const clue = clues.find((c) => c.id === currentClue);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-200 to-blue-700 text-white p-6">
      <h2 className="text-lg mb-2">Team {team}</h2>
      <h1 className="text-2xl font-bold mb-4">Clue {currentClue} of 5</h1>

      <div className="bg-blue-900 p-6 rounded-2xl shadow-xl max-w-md text-center">
        <p className="text-lg mb-4">{clue.riddle}</p>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your answer"
          className="w-full p-2 rounded text-black mb-3"
        />

        <button
          onClick={handleSubmit}
          className="w-full py-2 bg-blue-500 rounded-lg"
        >
          Submit
        </button>
      </div>

      <button
        onClick={resetGame}
        className="mt-6 text-sm underline opacity-70"
      >
        Reset
      </button>

      {showFinal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center">
          <div className="bg-white text-black p-8 rounded-2xl text-center">
            <h2 className="text-2xl font-bold mb-4">🎉 Final Step!</h2>
            <p className="mb-4">Go to X!</p>
            <button
              onClick={resetGame}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Restart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
