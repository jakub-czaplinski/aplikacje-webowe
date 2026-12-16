import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import BlogPage from "./components/BlogPage";
import ArticlePage from "./components/ArticlePage";
import DodajPage from "./components/DodajPage";

function App() {
  return (
    <BrowserRouter>
      {/* Navigation */}
      <nav>
        <Link to="/">Home</Link> | <Link to="/blog">Blog</Link> |{" "}
        <Link to="/dodaj">Dodaj</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/article/:id" element={<ArticlePage />} />
        <Route path="/dodaj" element={<DodajPage />} />
      </Routes>
    </BrowserRouter>
  );
}

function HomePage() {
  return (
    <div>
      <div className="bordered">
        <h1>Przywitanie</h1>
        <Link to="/blog">Link do /blog</Link>
      </div>
      <div className="bordered">
        <h2>Przydatne przyciski</h2>
        <button onClick={clearStorage}>Usuń wszystko z localStorage</button>
        <button onClick={initialValues}>Dodaj przykładowe artykuły</button>
      </div>
    </div>
  );
}

function clearStorage() {
  localStorage.clear();
}

function initialValues() {
  localStorage.setItem(
    "article:0",
    JSON.stringify({
      id: 0,
      title: "Witam na moim blogu",
      body: "Ten blog został stworzony na potrzeby zadania 8.2 z WdAI. Żadnych ciekawych informacji tutaj nie ma, same lorem ipsum i inne nudy",
    }),
  );
  localStorage.setItem(
    "article:1",
    JSON.stringify({
      id: 1,
      title: "Lorem ipsum dolor sit amet",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse feugiat consectetur aliquet. Maecenas quis laoreet ex. Morbi mollis consectetur odio, at dictum massa efficitur vitae. Aliquam eget sodales ligula. Phasellus vehicula a augue ut condimentum. Ut blandit enim molestie, ultrices nibh a, malesuada diam. Donec diam leo, rutrum eget ante in, porta iaculis dui. Sed vitae tortor vitae ex porttitor auctor. Integer faucibus dolor non nibh volutpat convallis. Quisque nunc urna, interdum ac quam quis, vulputate blandit velit. Vestibulum id tellus erat. Pellentesque suscipit non metus id dapibus. Maecenas rhoncus eros condimentum massa iaculis bibendum. Praesent finibus diam sit amet fermentum blandit. Vestibulum ac lorem risus. Mauris sit amet neque scelerisque, viverra arcu at, viverra lorem. ",
    }),
  );
  localStorage.setItem(
    "article:3",
    JSON.stringify({
      id: 3,
      title: "Lorem ipsum 2",
      body: "Suspendisse quis vehicula ante. Phasellus fringilla, mi id maximus efficitur, augue felis molestie tortor, et malesuada metus orci a dui. Ut dignissim lorem mauris, at hendrerit dolor sollicitudin in. Aliquam maximus at nibh sed aliquam. Cras suscipit elit nisl, id volutpat risus congue at. Nunc interdum odio nisl, sit amet condimentum nisi aliquam non. Vivamus hendrerit arcu metus, blandit consequat urna rhoncus sed. Nunc at arcu vestibulum, pretium ante eu, porta magna. Ut ligula quam, lacinia eget quam sit amet, dignissim mollis libero. Aenean a placerat tellus, lacinia sollicitudin diam. Duis at nisl mauris. Fusce urna urna, imperdiet at egestas vitae, mattis ut metus. In venenatis lectus vitae efficitur placerat. Cras ante arcu, sollicitudin at diam iaculis, imperdiet rutrum mi. ",
    }),
  );
  localStorage.setItem(
    "article:4",
    JSON.stringify({
      id: 4,
      title: "Gdzie jest artykuł 2?",
      body: "Podobno artykułu 2 nigdy nie było i po prostu sprawdzają jak sobie program poradzi jak jakiś cwaniak usunie z localstorage jeden wpis",
    }),
  );
  localStorage.setItem("articleCnt", "5");
}

export default App;
