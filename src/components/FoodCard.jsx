export default function FoodCard({ food, onAddToCart }) {
  return (
    <div className={`food-card ${!food.available ? "unavailable-card" : ""}`}>
      <img src={food.image} alt={food.name} className="food-image" />
      <div className="food-info">
        <div className="food-header">
          <h3>{food.name}</h3>
          <span className={`badge ${food.available ? "badge-available" : "badge-unavailable"}`}>
            {food.available ? "Available" : "Unavailable"}
          </span>
        </div>
        <p className="food-category">{food.category}</p>
        <p className="food-desc">{food.description}</p>
        <div className="food-footer">
          <span className="food-price">${food.price.toFixed(2)}</span>
          <button
            className="btn-primary"
            disabled={!food.available}
            onClick={() => onAddToCart(food)}
          >
            {food.available ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
}