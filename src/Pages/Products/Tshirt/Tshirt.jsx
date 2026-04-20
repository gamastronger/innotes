import "./Tshirt.css";
import ProductCard from "../../../components/ProductCard";

function Tshirt({ title, description, products }) {
  return (
    <section className="store-section">
      <header className="store-header">
        <h2>{title}</h2>
        <p>{description}</p>
      </header>

      <div className="product-grid">
        {products.map(({ id, name, price, image, description }) => (
          <ProductCard
            key={id}
            id={id}
            name={name}
            price={price}
            image={image}
            description={description}
          />
        ))}
      </div>
    </section>
  );
}

export default Tshirt;
