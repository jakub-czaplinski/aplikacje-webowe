interface ProductProps {
  name: String;
}

export default function Product(props: ProductProps) {
  return <h2>{props.name}</h2>;
}
