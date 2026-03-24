import { useState } from "react";
import MenuScreen from "./components/MenuScreen";
import ResultScreen from "./components/ResultScreen";
import LunarGame from "./game/LunarGame";

export type GameState = "menu" | "playing" | "success" | "crashed";

export default function App() {
  const [gameState, setGameState] = useState<GameState>("menu");
  const [currentLevel, setCurrentLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [landingSpeed, setLandingSpeed] = useState(0);
  const [gameKey, setGameKey] = useState(0);

  const handleStart = (level: number) => {
    setCurrentLevel(level);
    setGameKey((k) => k + 1);
    setGameState("playing");
  };
  const handleSuccess = (s: number, speed: number) => {
    setScore(s);
    setLandingSpeed(speed);
    setGameState("success");
  };
  const handleCrash = () => setGameState("crashed");
  const handleNextLevel = () => {
    const next = Math.min(currentLevel + 1, 4);
    setCurrentLevel(next);
    setGameKey((k) => k + 1);
    setGameState("playing");
  };
  const handleMenu = () => setGameState("menu");
  const handleRetry = () => {
    setGameKey((k) => k + 1);
    setGameState("playing");
  };

  return (
    <div className="w-screen h-[100dvh] bg-[#05070C] overflow-hidden relative">
      {gameState === "menu" && <MenuScreen onStart={handleStart} />}
      {gameState !== "menu" && (
        <LunarGame
          key={gameKey}
          level={currentLevel}
          onSuccess={handleSuccess}
          onCrash={handleCrash}
        />
      )}
      {(gameState === "success" || gameState === "crashed") && (
        <div className="absolute inset-0 z-50">
          <ResultScreen
            state={gameState}
            score={score}
            level={currentLevel}
            landingSpeed={landingSpeed}
            onNextLevel={handleNextLevel}
            onRetry={handleRetry}
            onMenu={handleMenu}
          />
        </div>
      )}
    </div>
  );
}
