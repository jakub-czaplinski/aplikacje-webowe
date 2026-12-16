import React from "react";
import logo from "./logo.svg";
import "./App.css";
import Cart from "./components/koszyk/Koszyk";
import NewCart from "./components/koszyk/NowyKoszyk";
import Counter from "./components/liczniki/Licznik";
import NewCounter from "./components/liczniki/NowyLicznik";
import Form from "./components/formularze/Formularz";
import Password from "./components/formularze/Haslo";
import SignIn from "./components/formularze/Logowanie";
import Ternary from "./components/inne/Ternary";
import Update from "./components/inne/Aktualizacja";
import Students from "./components/studenci/Studenci";
import StudentManager from "./components/studenci/StudentManager";
import Counter2 from "./components/efekty/Licznik";
import Title from "./components/efekty/Tytul";
import Countdown from "./components/efekty/Odliczanie";
import Comment from "./components/produkty/Komentarz";
import Comments from "./components/produkty/Komentarze";

function App() {
  return (
    <div className="borderChildren">
      <h1>1.1 Koszyk</h1>
      <Cart name="Zakupy" />
      <h1>1.2 NowyKoszyk</h1>
      <NewCart name="Nowe Zakupy" />
      <h1>2.1 Licznik</h1>
      <Counter />
      <h1>2.2 NowyLicznik</h1>
      <NewCounter />
      <h1>3.1 Formularz</h1>
      <Form />
      <h1>3.2 Haslo</h1>
      <Password />
      <h1>3.3 Logowanie</h1>
      <SignIn />
      <h1>4.1 Ternary</h1>
      <Ternary />
      <h1>4.2 Aktualizacja</h1>
      <Update />
      <h1>5.1 Studenci</h1>
      <Students />
      <h1>5.2 StudentManager</h1>
      <StudentManager />
      <h1>6.1 Licznik z useEffect</h1>
      <Counter2 />
      <h1>6.2 Tytul</h1>
      <Title />
      <h1>6.2 Odliczanie</h1>
      <Countdown />
      <h1>7.1 Komentarz</h1>
      <Comment
        id={13}
        body={"Nie polecam produktów tego allegrowicza"}
        postId={18}
        likes={2}
        user={{ id: 5, username: "użytkownik13", fullName: "Jan Kowalski" }}
      />
      <h1>7.2 Komentarze</h1>
      <Comments />
    </div>
  );
}

export default App;
