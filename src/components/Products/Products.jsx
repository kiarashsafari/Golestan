import { productCards } from "../../data/content";
import "./Products.css";

const Products = () => {
  return (
    <section className="products section">
      <div className="container">
        <h2 className="section__title">محصولات گلستان</h2>

        <div className="products__grid">
          {productCards.map((product) => (
            <article className="product-card" key={product.title}>
              <img
                className="product-card__image"
                src={product.image}
                alt={product.title}
              />
              <h3 className="product-card__title">{product.title}</h3>
              <p className="product-card__text">{product.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
