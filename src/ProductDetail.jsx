import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./productDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) {
    return <p className="loading">Loading...</p>;
  }

  return (
    <div className="product-detail-page">
      <div className="product-card">
        <div className="image-section">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="info-section">
          <h1>{product.name}</h1>
          <p className="desc">{product.description}</p>

          <h2 className="price">₹{product.price}</h2>
          <p className="stock">In stock: {product.stock}</p>

          <button className="add-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
