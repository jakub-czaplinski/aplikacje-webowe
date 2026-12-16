import { useState, useEffect } from "react";

export default function SignIn() {
  const [state, setState] = useState({ uname: "", pass1: "", pass2: "" });
  const [btnDisabled, setBtnDisabled] = useState(false);

  useEffect(() => {
    if (state.uname === "" || state.pass1 === "" || state.pass2 === "") {
      setBtnDisabled(false);
    } else {
      setBtnDisabled(true);
    }
  }, [state]);

  function Login() {
    if (state.pass1 === state.pass2) {
      alert("Zalogowano poprawnie");
    } else {
      alert("Hasła nie są zgodne");
    }
  }

  return (
    <div className="bordered">
      <input
        type="text"
        value={state.uname}
        onChange={(event) => {
          const val = event.currentTarget.value;
          setState((prevState) => ({ ...prevState, uname: val }));
        }}
      />
      <input
        type="text"
        value={state.pass1}
        onChange={(event) => {
          const val = event.currentTarget.value;
          setState((prevState) => ({ ...prevState, pass1: val }));
        }}
      />
      <input
        type="text"
        value={state.pass2}
        onChange={(event) => {
          const val = event.currentTarget.value;
          setState((prevState) => ({ ...prevState, pass2: val }));
        }}
      />
      <button onClick={Login} disabled={!btnDisabled}>
        Zaloguj
      </button>
    </div>
  );
}
