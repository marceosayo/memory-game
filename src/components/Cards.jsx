import { useEffect, useState, useRef } from "react";

export default function Cards() {
  const allLetters = [
    "A",
    "O",
    "L",
    "M",
    "N",
    "T",
    "5",
    "c",
    "o",
    "q",
    "r",
    "8",
  ];

  //generating pairs of 2 for each card
  const generateCards = (pairCount) => {
    const selected = allLetters.slice(0, pairCount);
    const doubled = [...selected, ...selected];

    return doubled
      .sort(() => 0.5 - Math.random())
      .map((letter, index) => ({
        id: index,
        value: letter,
        flipped: false,
        matched: false,
      }));
  };

  const [cards, setCards] = useState(generateCards(6));
  const [isLocked, setIsLocked] = useState(false);
  const [strikes, setStrikes] = useState(14);
  const [isGameOver, setIsGameOver] = useState(false);
  const [difficulty, setDifficulty] = useState("normal");

  //sounds
  const sounds = useRef({
    flip: new Audio(`${import.meta.env.BASE_URL}flip.mp3`),
    lose: new Audio(`${import.meta.env.BASE_URL}lose.mp3`),
    match: new Audio(`${import.meta.env.BASE_URL}match.mp3`),
    shuffle: new Audio(`${import.meta.env.BASE_URL}shuffle.mp3`),
  });

  const playSound = (name) => {
    const sound = sounds.current[name];
    if (!sound) return;

    sound.currentTime = 0;
    sound.play();
  };

  //flipping the cards and getting a match
  const handleFlip = (id) => {
    if (isLocked) return;

    setCards((c) => {
      const update = c.map((card) =>
        card.id === id && !card.flipped && !card.matched
          ? { ...card, flipped: true }
          : card
      );

      const flippedCards = update.filter(
        (card) => card.flipped && !card.matched
      );

      if (flippedCards.length === 2) {
        const [first, second] = flippedCards;

        if (first.value === second.value) {
          playSound("match");
          return update.map((card) =>
            card.value === first.value ? { ...card, matched: true } : card
          );
        } else {
          setStrikes((strike) => strike - 1);
          setIsLocked(true);
          setTimeout(() => {
            setCards((cAgain) =>
              cAgain.map((card) =>
                card.matched ? card : { ...card, flipped: false }
              )
            );
            setIsLocked(false);
          }, 1000);
        }
      }

      return update;
    });
  };

  //game reset
  const resetGame = () => {
    const shuffled = [...cards]
      .map((card) => ({
        ...card,
        flipped: false,
        matched: false,
      }))
      .sort(() => 0.5 - Math.random());

    setCards(shuffled);

    if (difficulty === "easy") {
      setStrikes(8);
    } else if (difficulty === "normal") {
      setStrikes(14);
    } else if (difficulty === "hard") {
      setStrikes(20);
    }
    setIsGameOver(false);
  };

  //reset game if strikes hit 0
  useEffect(() => {
    if (strikes <= 0) {
      playSound("lose");
      setIsGameOver(true);
      setTimeout(() => {
        resetGame();
      }, 1000);
    }
  }, [strikes]);

  //mechanics for difficulty buttons
  const handleDifficulty = (level) => {
    setDifficulty(level);

    if (level === "easy") {
      setCards(generateCards(4));
      setStrikes(8);
    }

    if (level === "normal") {
      setCards(generateCards(6));
      setStrikes(14);
    }

    if (level === "hard") {
      setCards(generateCards(12));
      setStrikes(20);
    }

    playSound("shuffle");
    setIsGameOver(false);
    setIsLocked(false);
  };

  return (
    <div>
      <p className="strikes">Strikes: {strikes}</p>

      <div
        className="cards"
        style={{
          gridTemplateColumns:
            difficulty === "easy" ? "repeat(4, 3em)" : "repeat(6, 3em)",
        }}
      >
        {cards.map((card) => (
          <div
            key={card.id}
            className={!isGameOver ? "card" : "game-over"}
            style={{ background: card.matched ? "#cbebc5" : "" }}
            onClick={() => {
              if (!card.flipped && !card.matched && !isLocked) {
                handleFlip(card.id);
                playSound("flip");
              }
            }}
          >
            {card.flipped || card.matched ? card.value : "?"}
          </div>
        ))}
      </div>

      <div className="difficulties">
        <button
          className={`easy-btn ${
            difficulty === "easy" ? "active" : "inactive"
          }`}
          onClick={() => handleDifficulty("easy")}
        >
          EASY
        </button>

        <button
          className={`normal-btn ${
            difficulty === "normal" ? "active" : "inactive"
          }`}
          onClick={() => handleDifficulty("normal")}
        >
          NORMAL
        </button>

        <button
          className={`hard-btn ${
            difficulty === "hard" ? "active" : "inactive"
          }`}
          onClick={() => handleDifficulty("hard")}
        >
          HARD
        </button>
      </div>
    </div>
  );
}
