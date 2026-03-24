import { useState } from "react";
import Questionnaire from "./components/Questionnaire";
import Messages from "./components/Messages";
import Cake from "./components/Cake";
import Memories from "./components/Memories";
import Letter from "./components/Letter";
import FloatingHearts from "./components/FloatingHearts";

export default function App() {

  const [step, setStep] = useState(0);

  const reset = () => {
    if (window.bgMusic) {
      window.bgMusic.pause();
      window.bgMusic.currentTime = 0;
    }
    setStep(0);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 to-purple-200 p-6 overflow-hidden">

      {/* Hearts background */}
      <FloatingHearts />

      <div className="relative z-10">

        {step === 0 && <Questionnaire next={() => setStep(1)} />}

        {step === 1 && <Messages next={() => setStep(2)} />}

        {step === 2 && <Cake next={() => setStep(3)} />}

        {step === 3 && <Memories next={() => setStep(4)} />}

        {step === 4 && <Letter reset={reset} />}

      </div>

    </div>
  );
}