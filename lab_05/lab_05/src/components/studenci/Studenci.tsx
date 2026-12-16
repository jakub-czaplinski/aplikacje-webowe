import React from "react";

interface StudentsProps {}

interface Student {
  id: number;
  name: String;
  surname: String;
  year: number;
}

export default function Students() {
  const StudentsArr: Student[] = [
    { id: 0, name: "Andrzej", surname: "Nowak", year: 2006 },
    { id: 1, name: "Bartek", surname: "Kowalski", year: 2005 },
    { id: 2, name: "Cezary", surname: "Baryka", year: 2000 },
    { id: 3, name: "Damian", surname: "Damianowski", year: 2007 },
    { id: 4, name: "Edwin", surname: "Edkowski", year: 2004 },
  ];

  const StudentsElements: React.JSX.Element[] = StudentsArr.map(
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
    </div>
  );
}
