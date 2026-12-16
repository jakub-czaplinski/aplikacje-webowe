import { MouseEventHandler } from "react";

interface CounterButtonProps {
  increment: MouseEventHandler;
}

export default function CounterButton(props: CounterButtonProps) {
  return <button onClick={props.increment}>Dodaj 1</button>;
}
