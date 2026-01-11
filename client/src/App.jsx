import { useEffect, useState } from "react";
import "./App.css";
import runGimini from "./api/Ai";
import Robot from "./assets/Robot.png";
const App = () => {
  let speechRecognition = window.speechRecognition || window.webkitSpeechRecognition;
  let recognition = new speechRecognition();
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;
  async function AiResponse(prompt) {
    let text = await runGimini(prompt);
    const newText =
      text.split("**") &&
      text.split("*") &&
      text.replace("google", "Liton Das") &&
      text.replace("Google", "Liton Das");
    speak(newText);
  }
  recognition.onresult = (e) => {
    let currIndex = e.resultIndex;
    const transcript = e.results[currIndex][0].transcript;
    AiResponse(transcript);
  };
  function speak(text) {
    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = 1;
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.lang = "hi-IN"; // or "en-GB"
    recognition.stop();
    synth.speak(utterance);
  }
  return (
    <>
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center
             gap-6 sm:gap-8 md:gap-10
             bg-linear-to-br from-slate-900 via-gray-900 to-black
             px-4 sm:px-6 md:px-8"
      >
        {/* Robot Avatar */}
        <div className="relative flex items-center justify-center">
          {/* Glow Ring */}
          <div
            className="absolute inset-0 rounded-full
                 bg-teal-400 blur-2xl
                 opacity-30 sm:opacity-40
                 animate-pulse"
          />

          <img
            src={Robot}
            alt="Robot"
            className="
        relative
        w-28 h-28
        sm:w-36 sm:h-36
        md:w-44 md:h-44
        lg:w-56 lg:h-56
        xl:w-64 xl:h-64
        object-contain
        animate-bounce-slow
        hover:scale-105
        transition-transform duration-300
      "
          />
        </div>

        {/* Action Button */}
        <button
          onClick={() => recognition.start()}
          className="
      group relative
      flex items-center justify-center gap-2
      px-6 py-3
      sm:px-8 sm:py-3.5
      md:px-10 md:py-4
      text-sm sm:text-base md:text-lg
      font-semibold text-white
      rounded-full
      bg-teal-500 hover:bg-teal-600
      active:scale-95
      transition-all duration-200
      shadow-lg shadow-teal-500/40
      focus:outline-none focus:ring-2 focus:ring-teal-400
    "
        >
          {/* Ripple Effect */}
          <span
            className="absolute inset-0 rounded-full
                 bg-teal-400
                 opacity-0 group-hover:opacity-30
                 animate-ping"
          />

          <span className="relative z-10 flex items-center gap-2">
            🎙 <span>Start Listening</span>
          </span>
        </button>
      </div>
    </>
  );
};

export default App;
