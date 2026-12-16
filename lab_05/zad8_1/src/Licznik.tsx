import { useEffect, useState } from "react";

export default function Counter() {
  const [state, setState] = useState(0);

  function increment() {
    window.localStorage.setItem("counterState", (state + 1).toString());
    setState(state + 1);
  }

  useEffect(() => {
    let counterState = window.localStorage.getItem("counterState");
    setState(counterState ? parseInt(counterState) : 0);
  }, []);

  return (
    <div className="bordered">
      <div className="counter">{state}</div>
      <button onClick={increment}>Dodaj 1</button>
    </div>
  );
}
