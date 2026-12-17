export default function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="cart-item">
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p>${item.price.toFixed(2)} each</p>
      </div>
      <div className="cart-item-controls">
        <button onClick={() => onDecrease(item.id)} aria-label="Decrease quantity">-</button>
        <span>{item.quantity}</span>
        <button onClick={() => onIncrease(item.id)} aria-label="Increase quantity">+</button>
        <button className="btn-remove" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  );
}