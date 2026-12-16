import { useState } from "react";
import CounterButton from "./Przycisk";

export default function NewCounter() {
  const [state, setState] = useState(0);
  const increment = () => setState(state + 1);

  return (
    <div className="bordered">
      <div className="counter">{state}</div>
      <CounterButton increment={increment} />
    </div>
  );
}
