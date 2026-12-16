import { useState } from "react";

export default function Form() {
  const [state, setState] = useState("Wpisz coś");

  return (
    <div className="bordered">
      <input
        type="text"
        value={state}
        onChange={(event) => setState(event.currentTarget.value)}
      />
      <div>{state}</div>
    </div>
  );
}
