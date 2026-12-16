import { useEffect, useState } from "react";

export default function Counter2() {
  const [state, setState] = useState(0);

  useEffect(() => console.log("Hello world"), []);

  useEffect(() => console.log("Licznik zwiększył się do " + state));

  return (
    <div className="bordered">
      <div className="counter">{state}</div>
      <button
        onClick={() => {
          setState(state + 1);
        }}
      >
        Dodaj 1
      </button>
    </div>
  );
}
