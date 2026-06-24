import { useState, useEffect } from "react";
import avatar from "../assets/avatar.png";

const Intro = ({ onComplete }) => {
  const [displayText, setDisplayText] = useState("");
  const [isFloating, setIsFloating] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [showWave, setShowWave] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const fullText = "Hi, I'm Harshita! 👋";

  useEffect(() => {
    // 0.9s: Start floating (right after jumpIn finishes)
    const floatTimeout = setTimeout(() => {
      setIsFloating(true);
    }, 900);

    // 1.0s: Fade in speech bubble container
    const bubbleTimeout = setTimeout(() => {
      setShowBubble(true);
    }, 1000);

    // 1.2s: Start typing
    const textArray = Array.from(fullText);
    const typingTimeout = setTimeout(() => {
      let index = 0;
      const interval = setInterval(() => {
        if (index < textArray.length) {
          const char = textArray[index];
          setDisplayText((prev) => prev + char);
          index++;
        }
        if (index === textArray.length) {
          clearInterval(interval);
        }
      }, 70);
      return () => clearInterval(interval);
    }, 1200);

    // 1.8s: Start waving hand animation
    const waveTimeout = setTimeout(() => {
      setShowWave(true);
    }, 1800);

    // 2.0s: Subtitle fades in
    const subtitleTimeout = setTimeout(() => {
      setShowSubtitle(true);
    }, 2000);

    // 2.5s: Welcome text fades in
    const welcomeTimeout = setTimeout(() => {
      setShowWelcome(true);
    }, 2500);

    // 3.8s: Start fade out
    const fadeTimeout = setTimeout(() => {
      setIsFadingOut(true);
    }, 3800);

    // 4.6s: Complete intro and remove from DOM
    const completeTimeout = setTimeout(() => {
      onComplete();
    }, 4600);

    return () => {
      clearTimeout(floatTimeout);
      clearTimeout(bubbleTimeout);
      clearTimeout(typingTimeout);
      clearTimeout(waveTimeout);
      clearTimeout(subtitleTimeout);
      clearTimeout(welcomeTimeout);
      clearTimeout(fadeTimeout);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsFadingOut(true);
    const skipComplete = setTimeout(() => {
      onComplete();
    }, 800);
    return () => clearTimeout(skipComplete);
  };

  return (
    <>
      <style>{`
        @keyframes jumpIn {
          0%   { transform: translateY(120px); opacity: 0; }
          40%  { transform: translateY(-30px); opacity: 1; }
          60%  { transform: translateY(-10px); }
          75%  { transform: translateY(-20px); }
          90%  { transform: translateY(-5px); }
          100% { transform: translateY(0px); opacity: 1; }
        }

        @keyframes float {
          0%   { transform: translateY(0px); }
          50%  { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }

        @keyframes shadowJump {
          0%   { transform: scale(0.3); opacity: 0.1; }
          40%  { transform: scale(1.2); opacity: 0.4; }
          60%  { transform: scale(0.9); opacity: 0.35; }
          75%  { transform: scale(1.1); opacity: 0.4; }
          90%  { transform: scale(0.95); opacity: 0.32; }
          100% { transform: scale(1); opacity: 0.3; }
        }

        @keyframes shadowFloat {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50%      { transform: scale(0.85); opacity: 0.2; }
        }

        @keyframes wave {
          0%   { transform: rotate(0deg); }
          15%  { transform: rotate(20deg); }
          30%  { transform: rotate(-10deg); }
          45%  { transform: rotate(20deg); }
          60%  { transform: rotate(-5deg); }
          75%  { transform: rotate(15deg); }
          100% { transform: rotate(0deg); }
        }

        @keyframes blink {
          50% { border-color: transparent }
        }

        .avatar-animate {
          animation: jumpIn 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .avatar-animate.idle-float {
          animation: float 2.5s ease-in-out infinite;
        }

        .shadow-animate {
          animation: shadowJump 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .shadow-animate.idle-float {
          animation: shadowFloat 2.5s ease-in-out infinite;
        }

        .wave-emoji {
          display: inline-block;
          transform-origin: 70% 70%;
          animation: wave 1.2s ease-in-out 2;
        }

        .speech-bubble::after {
          content: "";
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          border: 10px solid transparent;
          border-top-color: #ffffff;
          border-bottom: 0;
        }

        .typing-cursor {
          border-right: 2px solid #111111;
          animation: blink 0.75s step-end infinite;
          margin-left: 2px;
        }
      `}</style>
      <div
        className="fixed inset-0 flex flex-col items-center justify-center select-none animate-none"
        style={{
          zIndex: 9999,
          backgroundColor: "#0a0a0a",
          opacity: isFadingOut ? 0 : 1,
          transition: "opacity 0.8s ease",
          pointerEvents: isFadingOut ? "none" : "auto",
          gap: "16px",
        }}
      >
        {/* Upper content: Speech Bubble */}
        <div
          style={{
            height: "80px",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            opacity: showBubble ? 1 : 0,
            transform: showBubble ? "translateY(0)" : "translateY(-10px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          <div className="flex items-center gap-3 mb-4 relative">
            <div
              className="speech-bubble relative bg-white text-[#111111] px-5 py-3 rounded-[16px] font-bold text-[1.2rem] shadow-lg flex items-center"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
              }}
            >
              <span>{displayText}</span>
              {displayText.length < fullText.length && (
                <span className="typing-cursor">&nbsp;</span>
              )}
            </div>
            {showWave && (
              <span className="wave-emoji text-[2.5rem] inline-block">👋</span>
            )}
          </div>
        </div>

        {/* Middle Content: Avatar + Shadow */}
        <div className="relative flex flex-col items-center justify-center">
          <img
            src={avatar}
            alt="Harshita Nagpal Avatar"
            className={`avatar-animate ${isFloating ? "idle-float" : ""}`}
            style={{
              width: "280px",
              height: "280px",
              objectFit: "cover",
              borderRadius: "50%",
              border: "3px dashed #a78bfa",
              filter: "drop-shadow(0 0 30px rgba(167,139,250,0.4))",
              zIndex: 10,
            }}
          />
          <div
            className={`shadow-animate ${isFloating ? "idle-float" : ""}`}
            style={{
              width: "120px",
              height: "16px",
              background: "radial-gradient(ellipse, rgba(167,139,250,0.3), transparent)",
              marginTop: "12px",
              zIndex: 5,
            }}
          />
        </div>

        {/* Bottom Content: Subtitle + Muted text */}
        <div className="flex flex-col items-center gap-2 mt-4 text-center">
          <p
            className="text-[#777777] text-[1.1rem] font-medium"
            style={{
              fontFamily: "'Inter', sans-serif",
              opacity: showSubtitle ? 1 : 0,
              transform: showSubtitle ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.5s ease, transform 0.5s ease",
            }}
          >
            Full Stack Developer · AI/ML Engineer
          </p>

          <p
            className="text-[#444444] text-[0.9rem] italic"
            style={{
              fontFamily: "'Inter', sans-serif",
              opacity: showWelcome ? 1 : 0,
              transform: showWelcome ? "translateY(0)" : "translateY(10px)",
              transition: "opacity 0.5s ease, transform 0.5s ease",
            }}
          >
            Welcome to my portfolio ✨
          </p>
        </div>

        {/* Skip button */}
        <button
          onClick={handleSkip}
          className="absolute bottom-6 right-8 text-[#777777] text-[0.8rem] cursor-pointer hover:text-white transition-colors duration-200"
          style={{
            background: "none",
            border: "none",
            outline: "none",
          }}
        >
          Skip →
        </button>
      </div>
    </>
  );
};

export default Intro;
