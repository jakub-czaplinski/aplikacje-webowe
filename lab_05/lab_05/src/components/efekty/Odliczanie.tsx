import { useEffect, useState } from "react";

export default function Countdown() {
  const STARTING_TIME = 15.0;

  const [count, setCount] = useState(STARTING_TIME);
  const [intervalId, setIntervalId] = useState<number | undefined>(undefined);
  const [buttonText, setButtonText] = useState("START");
  const [buttonDisabled, setButtonDisabled] = useState(false);

  function buttonPress() {
    if (buttonText === "START") {
      setButtonText("STOP");
      setIntervalId(
        window.setInterval(() => {
          setCount((c) => Math.round((c - 0.1) * 10) / 10);
        }, 100),
      );
    } else if (buttonText === "STOP") {
      setButtonText("START");
      clearInterval(intervalId);
      setIntervalId(undefined);
    }
  }

  useEffect(() => {
    if (count === 0) {
      setButtonText("Odliczanie zakończone");
      clearInterval(intervalId);
      setIntervalId(undefined);
      setButtonDisabled(true);
    }
  }, [count, intervalId]);

  return (
    <div className="bordered">
      <div>{count}s</div>
      <button disabled={buttonDisabled} onClick={buttonPress}>
        {buttonText}
      </button>
    </div>
  );
}
