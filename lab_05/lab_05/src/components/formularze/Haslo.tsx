import { useEffect, useState } from "react";

export default function Password() {
  const [state, setState] = useState({ v1: "", v2: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (state.v1 === "" && state.v2 === "") {
      setMessage("Proszę wprowadzić hasło");
    } else if (state.v1 !== state.v2) {
      setMessage("Hasła nie są zgodne");
    } else {
      setMessage("");
    }
  }, [state]);

  return (
    <div className="bordered">
      <input
        type="text"
        value={state.v1}
        onChange={(event) => {
          const val = event.currentTarget.value;
          setState((prevState) => ({
            ...prevState,
            v1: val,
          }));
        }}
      />
      <input
        type="text"
        value={state.v2}
        onChange={(event) => {
          const val = event.currentTarget.value;
          setState((prevState) => ({
            ...prevState,
            v2: val,
          }));
        }}
      />
      <p>{message}</p>
    </div>
  );
}
