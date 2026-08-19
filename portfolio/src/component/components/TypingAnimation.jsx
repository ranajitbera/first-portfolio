import React from "react";
import { TypeAnimation } from "react-type-animation";
const TypingAnimation = () => {
  return (
    <div>
      <TypeAnimation
        sequence={[
          // Same substring at the start will only be typed out once, initially
          "I am a Python developer",
          1000, // wait 1s before replacing "Mice" with "Hamsters"
          "I am a MERN Stack developer",
          1000,
          "I am a FullStack Web developer",
          1000,
          "I am a Software Engineer",
          1000,
        ]}
        wrapper="span"
        speed={50}
        style={{ fontSize: "2em", display: "inline-block" }}
        repeat={Infinity}
      />
    </div>
  );
};

export default TypingAnimation;
