import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DodajPage() {
  const [state, setState] = useState({ title: "", body: "" });
  const navigate = useNavigate();

  function updateState(
    event:
      | React.ChangeEvent<HTMLTextAreaElement>
      | React.ChangeEvent<HTMLInputElement>,
    field: string,
  ) {
    const formElement = event.currentTarget;
    switch (field) {
      case "title":
        setState((prevState) => ({
          ...prevState,
          title: formElement.value,
        }));
        break;
      case "body":
        setState((prevState) => ({
          ...prevState,
          body: formElement.value,
        }));
        break;
    }
  }

  function addArticle() {
    if (state.title.length < 3) {
      alert("Nadaj dłuższy tytuł");
      return;
    }
    if (state.body.length < 5) {
      alert("Rozpisz się bardziej w treści");
      return;
    }
    const articleCntStr = window.localStorage.getItem("articleCnt");
    let articleCnt = 0;
    if (articleCntStr) {
      articleCnt = parseInt(articleCntStr);
    }
    const newArticle = { id: articleCnt, title: state.title, body: state.body };
    window.localStorage.setItem(
      "article:" + articleCnt,
      JSON.stringify(newArticle),
    );
    window.localStorage.setItem("articleCnt", (articleCnt + 1).toString());
    navigate("/blog");
  }

  return (
    <div className="bordered">
      <input
        placeholder="Tytuł"
        className="title-area"
        onChange={(event) => {
          updateState(event, "title");
        }}
      />
      <textarea
        placeholder="Treść"
        className="body-area"
        onChange={(event) => {
          updateState(event, "body");
        }}
      />
      <button onClick={addArticle}>Dodaj</button>
    </div>
  );
}
