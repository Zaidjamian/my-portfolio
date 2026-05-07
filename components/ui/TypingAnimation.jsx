"use client";
import { useState, useEffect } from "react";

export default function TypingAnimation({ strings, speed = 80, deleteSpeed = 40, pauseTime = 2000 }) {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentString = strings[currentIndex];
    let timeout;

    if (!isDeleting && displayText === currentString) {
      timeout = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % strings.length);
    } else {
      const nextText = isDeleting
        ? currentString.slice(0, displayText.length - 1)
        : currentString.slice(0, displayText.length + 1);

      timeout = setTimeout(() => setDisplayText(nextText), isDeleting ? deleteSpeed : speed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, strings, speed, deleteSpeed, pauseTime]);

  return (
    <span>
      <span className="gradient-text">{displayText}</span>
      <span className="typing-cursor" />
    </span>
  );
}
