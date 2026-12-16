import { useState } from "react";

export default function Update() {
  const [state, setState] = useState({ name: "Pomidor", price: 50 });

  return (
    <div className="bordered">
      <div>
        Aktualnie {state.name} kosztuje {state.price}
      </div>
      <button
        onClick={() => setState((prevState) => ({ ...prevState, price: 100 }))}
      >
        Zmień cenę
      </button>
    </div>
  );
}
