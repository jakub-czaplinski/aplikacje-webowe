import { useParams } from "react-router-dom";

export default function ArticlePage() {
  const { id } = useParams();
  if (!id || (!parseInt(id) && parseInt(id) !== 0)) {
    console.log(id, id ? parseInt(id) : undefined);
    return <div>Article id {id} is not a valid number</div>;
  }

  const articleStr = window.localStorage.getItem("article:" + id);
  if (!articleStr) {
    return <div>article number {id} does not exist</div>;
  }

  const article = JSON.parse(articleStr);

  return (
    <div className="article bordered">
      <p className="article-title">
        {article.id}: {article.title}
      </p>
      <p className="article-body">{article.body}</p>
    </div>
  );
}
