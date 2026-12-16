import { useState } from "react";

export default function Counter() {
  const [state, setState] = useState(0);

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
