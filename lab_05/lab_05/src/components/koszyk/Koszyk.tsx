import Product from "./Produkt";

interface CartProps {
  name: String;
}

export default function Cart(props: CartProps) {
  return (
    <div className="bordered">
      <h1>{props.name}</h1>
      <ul>
        <li key={1}>
          <Product name="Jabłko" />
        </li>
        <li key={2}>
          <Product name="Gruszka" />
        </li>
        <li key={3}>
          <Product name="Banan" />
        </li>
        <li key={4}>
          <Product name="Śliwka" />
        </li>
        <li key={5}>
          <Product name="Pomarańcz" />
        </li>
      </ul>
    </div>
  );
}
