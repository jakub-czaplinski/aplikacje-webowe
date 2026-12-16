import Product from "./Produkt";

interface NewCartProps {
  name: String;
}

export default function NewCart(props: NewCartProps) {
  let productsArr = ["Marchewka", "Kij", "Ogórek", "Pietruszka", "Cukinia"];
  let products: React.JSX.Element[] = productsArr.map((productName: String) => (
    <li key={productName.toString()}>
      <Product name={productName} />
    </li>
  ));

  return (
    <div className="bordered">
      <h1>{props.name}</h1>
      <ul>{products}</ul>
    </div>
  );
}
