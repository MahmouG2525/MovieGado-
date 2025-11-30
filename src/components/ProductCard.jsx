import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition duration-300">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full h-48 object-cover rounded-md mb-3"
      />

      <h2 className="text-lg font-semibold text-gray-800">{product.title}</h2>
      <h3 className="text-blue-600 font-bold mt-1">${product.price}</h3>

      <Link
        to={`/productdetails/${product.id}`}
        className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
      >
        Show Details
      </Link>
    </div>
  );
}

export default ProductCard;
