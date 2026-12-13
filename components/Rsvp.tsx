"use client";

import { useState } from "react";
import { celebrate } from "@/lib/celebrate";

/** Shows a friendly reply only. Answers are not sent or stored anywhere. */
export default function Rsvp() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);

  return (
    <>
      <div className="rsvp-buttons">
        <button
          type="button"
          className={`rsvp-btn yes ${answer === "yes" ? "happy" : ""}`}
          onClick={(e) => {
            setAnswer("yes");
            celebrate(e.currentTarget, 120, 90);
          }}
        >
          Yes, I&apos;ll be there!
        </button>
        <button
          type="button"
          className={`rsvp-btn no ${answer === "no" ? "sad" : ""}`}
          onClick={() => setAnswer("no")}
        >
          Sorry, I can&apos;t make it
        </button>
      </div>
      <p className={`rsvp-message ${answer ? "show" : ""}`} role="status">
        {answer === "yes" && "Yay! Can't wait to celebrate with you 🎉"}
        {answer === "no" && "We’ll miss you... but you’ll be in our hearts ❤️"}
      </p>
    </>
  );
}
