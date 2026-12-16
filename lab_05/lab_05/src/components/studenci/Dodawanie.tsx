import { useState } from "react";

interface addStudentProps {
  addStudentFunc: Function;
}

export default function AddStudent(props: addStudentProps) {
  const [state, setState] = useState({ name: "", surname: "", year: 0 });

  function addStudent() {
    if (state.name.trim() === "") {
      alert("Wprowadź imie studenta");
      return;
    }
    if (state.surname.trim() === "") {
      alert("Wprowadź nazwisko studenta");
      return;
    }
    if (isNaN(state.year)) {
      alert("Wprowadź poprawny rocznik");
      return;
    }
    props.addStudentFunc(state.name, state.surname, state.year);
  }

  return (
    <div className="bordered">
      <input
        placeholder="Imie"
        type="text"
        value={state.name}
        onChange={(event) => {
          const val = event.currentTarget.value;
          setState((prevState) => ({ ...prevState, name: val }));
        }}
      />
      <input
        placeholder="Nazwisko"
        type="text"
        value={state.surname}
        onChange={(event) => {
          const val = event.currentTarget.value;
          setState((prevState) => ({ ...prevState, surname: val }));
        }}
      />
      <input
        placeholder="Rocznik"
        type="number"
        value={state.year}
        onChange={(event) => {
          const val = event.currentTarget.value;
          setState((prevState) => ({ ...prevState, year: parseInt(val) }));
        }}
      />
      <button
        onClick={() => {
          addStudent();
        }}
      >
        Dodaj
      </button>
    </div>
  );
}
