import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./prod.css";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/products`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Our Products
      </h2>

      <div className="grid">
        {products.map((item) => (
          <div className="card" key={item._id}>
            <img
              className="product-img"
              src={item.image}
              alt={item.name}
            />

            <div className="card-body">
              <p className="title">{item.name}</p>
              <p className="desc">{item.description}</p>
              <p className="price">₹{item.price}</p>

              <Link className="btn" to={`/products/${item._id}`}>
                View Product
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
