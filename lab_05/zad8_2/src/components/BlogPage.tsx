import React from "react";
import { Link } from "react-router-dom";

interface Article {
  id: number;
  title: string;
  body: string;
}

export default function BlogPage() {
  const articles: React.JSX.Element[] = Object.keys(localStorage)
    .filter((key) => key.startsWith("article:"))
    .flatMap((key): Article[] => {
      const raw = localStorage.getItem(key);
      return raw ? [JSON.parse(raw) as Article] : [];
    }) // flatMap because typescript is scared that .filter doesnt filter
    .sort((a, b) => {
      return a.id - b.id;
    })
    .map((article: Article): React.JSX.Element => {
      return (
        <li key={article.id}>
          <Link to={"/article/" + article.id}>
            {article.id}: {article.title}
          </Link>
        </li>
      );
    });

  return (
    <div className="bordered">
      <h2>Artykuły: </h2>
      {articles.length ? <ul>{articles}</ul> : <p>Brak artykułów</p>}
    </div>
  );
}
