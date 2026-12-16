import React, { useState } from "react";
import AddStudent from "./Dodawanie";

interface StudentManagerProps {}

interface Student {
  id: number;
  name: String;
  surname: String;
  year: number;
}

export default function StudentManager(props: StudentManagerProps) {
  const [state, setState] = useState({
    students: [
      { id: 0, name: "Andrzej", surname: "Nowak", year: 2006 },
      { id: 1, name: "Bartek", surname: "Kowalski", year: 2005 },
      { id: 2, name: "Cezary", surname: "Baryka", year: 2000 },
      { id: 3, name: "Damian", surname: "Damianowski", year: 2007 },
      { id: 4, name: "Edwin", surname: "Edkowski", year: 2004 },
    ],
  });

  function addStudentFunc(name: string, surname: string, year: number) {
    setState({
      students: state.students.concat({
        id: state.students[state.students.length - 1].id + 1,
        name: name,
        surname: surname,
        year: year,
      }),
    });
  }

  const StudentsElements: React.JSX.Element[] = state.students.map(
    (student: Student): React.JSX.Element => {
      return (
        <tr key={student.id}>
          <td>{student.name}</td>
          <td>{student.surname}</td>
          <td>{student.year}</td>
        </tr>
      );
    },
  );

  return (
    <div className="bordered">
      <table border={2} cellPadding={10}>
        <thead>
          <tr>
            <th>Imie</th>
            <th>Nazwisko</th>
            <th>Rocznik</th>
          </tr>
        </thead>
        <tbody>{StudentsElements}</tbody>
      </table>
      <AddStudent addStudentFunc={addStudentFunc} />
    </div>
  );
}
