import { useEffect, useState } from "react";

export default function Title() {
  const [state, setState] = useState("");

  useEffect(() => {
    document.title = state;
  }, [state]);

  return (
    <div className="bordered">
      <input
        type="text"
        placeholder="Tytuł strony"
        onChange={(event) => {
          const val = event.currentTarget.value;
          setState(val);
        }}
      />
    </div>
  );
}
