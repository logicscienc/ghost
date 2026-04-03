import { useState, useEffect } from "react";
// import boo from "../sound/boo.mpeg";
import { useRef } from "react";
export default function ThemeToggle() {
  const [isOn, setIsOn] = useState(false);
  const audioRef = useRef(null);


  const handleToggle = () => {
    setIsOn(!isOn);

    // play sound effect
    if(audioRef.current){
        audioRef.current.currentTime = 0; // restart sound
      audioRef.current.play();
    }
  };

  useEffect(() => {
    if (isOn) {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [isOn]);

  return (
    <div
  className={`w-full h-screen flex flex-col justify-center items-center transition-all duration-500 ${
    isOn ? "bg-white" : "bg-black"
  }`}
>

   {/* SOUND */}
      <audio ref={audioRef}>
  <source src="/sounds/boo.mp3" type="audio/mpeg" />
</audio>
      
      <div
        className={`mb-3 ${isOn ? "text-black" : "text-white"} transition-all duration-300 ${
          isOn ? "opacity-100" : "opacity-0"
        }`}
      >
        Boo!
      </div>

      <label className="relative inline-block w-[100px] h-[25px]">
        <input
          type="checkbox"
          checked={isOn}
          onChange={handleToggle}
          className="opacity-0 w-0 h-0"
        />

        <div className="slider absolute cursor-pointer inset-0 bg-gray-500 transition duration-400 rounded-full">
          
          <div
            className={`absolute top-0 transition-transform duration-400 ${
              isOn ? "translate-x-[65px]" : "translate-x-0"
            }`}
          >
            <div className="ghost"></div>
          </div>

        </div>
      </label>
    </div>
  );
}