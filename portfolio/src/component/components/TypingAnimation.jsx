import React from "react";
import { TypeAnimation } from "react-type-animation";

const TypingAnimation = () => {
  return (
    <div style={{ width: "100%", overflow: "hidden" }}>
      <TypeAnimation
        sequence={[
          "I am a Python developer",
          1000,
          "I am a MERN Stack developer",
          1000,
          "I am a FullStack Web developer",
          1000,
          "I am a Software Engineer",
          1000,
        ]}
        wrapper="span"
        speed={50}
        style={{
          /* Scales dynamically between 1.1rem (mobile) and 2rem (desktop) */
          fontSize: "clamp(1.1rem, 4.5vw, 2rem)",
          display: "inline-block",
          whiteSpace: "nowrap",
        }}
        repeat={Infinity}
      />
    </div>
  );
};

export default TypingAnimation;
