'use client';

import { useState } from 'react';

interface AnimalLetter {
  letter: string;
  animal: string;
  emoji: string;
  rhyme: string;
}

const alphabetData: AnimalLetter[] = [
  { letter: 'A', animal: 'Alligator', emoji: '🐊', rhyme: 'A is for Alligator, snapping by the shore' },
  { letter: 'B', animal: 'Bear', emoji: '🐻', rhyme: 'B is for Bear, who loves to roar and snore' },
  { letter: 'C', animal: 'Cat', emoji: '🐱', rhyme: 'C is for Cat, who purrs in the sun' },
  { letter: 'D', animal: 'Dolphin', emoji: '🐬', rhyme: 'D is for Dolphin, who leaps just for fun' },
  { letter: 'E', animal: 'Elephant', emoji: '🐘', rhyme: 'E is for Elephant, big and gray' },
  { letter: 'F', animal: 'Fox', emoji: '🦊', rhyme: 'F is for Fox, who slips away' },
  { letter: 'G', animal: 'Giraffe', emoji: '🦒', rhyme: 'G is for Giraffe, tall and neat' },
  { letter: 'H', animal: 'Hippo', emoji: '🦛', rhyme: 'H is for Hippo, with muddy feet' },
  { letter: 'I', animal: 'Iguana', emoji: '🦎', rhyme: 'I is for Iguana, basking all day' },
  { letter: 'J', animal: 'Jaguar', emoji: '🐆', rhyme: 'J is for Jaguar, sleek and gray' },
  { letter: 'K', animal: 'Kangaroo', emoji: '🦘', rhyme: 'K is for Kangaroo, hopping so high' },
  { letter: 'L', animal: 'Lion', emoji: '🦁', rhyme: 'L is for Lion, king of the sky' },
  { letter: 'M', animal: 'Monkey', emoji: '🐵', rhyme: 'M is for Monkey, swinging with glee' },
  { letter: 'N', animal: 'Narwhal', emoji: '🐋', rhyme: 'N is for Narwhal, horn in the sea' },
  { letter: 'O', animal: 'Owl', emoji: '🦉', rhyme: 'O is for Owl, who hoots at night' },
  { letter: 'P', animal: 'Penguin', emoji: '🐧', rhyme: 'P is for Penguin, dressed in white' },
  { letter: 'Q', animal: 'Quokka', emoji: '🐨', rhyme: 'Q is for Quokka, smiling bright' },
  { letter: 'R', animal: 'Rabbit', emoji: '🐰', rhyme: 'R is for Rabbit, quick in flight' },
  { letter: 'S', animal: 'Snake', emoji: '🐍', rhyme: 'S is for Snake, who slithers low' },
  { letter: 'T', animal: 'Tiger', emoji: '🐯', rhyme: 'T is for Tiger, with stripes that glow' },
  { letter: 'U', animal: 'Unicorn', emoji: '🦄', rhyme: 'U is for Unicorn, magical and bright' },
  { letter: 'V', animal: 'Vulture', emoji: '🦅', rhyme: 'V is for Vulture, soaring in flight' },
  { letter: 'W', animal: 'Whale', emoji: '🐳', rhyme: 'W is for Whale, swimming so deep' },
  { letter: 'X', animal: 'X-ray Fish', emoji: '🐟', rhyme: 'X is for X-ray Fish, secrets to keep' },
  { letter: 'Y', animal: 'Yak', emoji: '🐃', rhyme: 'Y is for Yak, with fur so thick' },
  { letter: 'Z', animal: 'Zebra', emoji: '🦓', rhyme: 'Z is for Zebra, black and white so slick' }
];

export default function Home() {
  const [selectedLetter, setSelectedLetter] = useState<AnimalLetter | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const playSound = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(selectedLetter?.rhyme);
      utterance.rate = 0.8;
      utterance.pitch = 1.2;
      window.speechSynthesis.speak(utterance);
    }
  };

  const nextLetter = () => {
    const nextIdx = (currentIndex + 1) % alphabetData.length;
    setCurrentIndex(nextIdx);
    setSelectedLetter(alphabetData[nextIdx]);
  };

  const prevLetter = () => {
    const prevIdx = currentIndex === 0 ? alphabetData.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIdx);
    setSelectedLetter(alphabetData[prevIdx]);
  };

  return (
    <div className="container">
      <h1 className="title">🐾 Animal Alphabet Adventure 🐾</h1>

      <div className="controls">
        <button
          className="btn"
          onClick={() => {
            setCurrentIndex(0);
            setSelectedLetter(alphabetData[0]);
          }}
        >
          📖 Start Reading
        </button>
        <button
          className="btn"
          onClick={() => {
            const randomIdx = Math.floor(Math.random() * alphabetData.length);
            setCurrentIndex(randomIdx);
            setSelectedLetter(alphabetData[randomIdx]);
          }}
        >
          🎲 Random Letter
        </button>
      </div>

      <div className="alphabet-grid">
        {alphabetData.map((item, index) => (
          <div
            key={item.letter}
            className="letter-card"
            onClick={() => {
              setCurrentIndex(index);
              setSelectedLetter(item);
            }}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="letter">{item.letter}</div>
            <div className="animal-emoji">{item.emoji}</div>
            <div className="rhyme">{item.rhyme}</div>
          </div>
        ))}
      </div>

      {selectedLetter && (
        <div className="modal" onClick={() => setSelectedLetter(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedLetter(null)}>×</button>
            <div className="modal-letter">{selectedLetter.letter}</div>
            <div className="modal-emoji">{selectedLetter.emoji}</div>
            <div className="modal-rhyme">{selectedLetter.rhyme}</div>
            <div style={{ marginTop: '30px' }}>
              <button className="btn" onClick={prevLetter}>⬅️ Previous</button>
              <button className="btn" onClick={playSound}>🔊 Listen</button>
              <button className="btn" onClick={nextLetter}>Next ➡️</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
