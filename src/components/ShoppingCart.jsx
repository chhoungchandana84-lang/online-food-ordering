import CartItem from "./CartItem";

export default function ShoppingCart({
  cartItems,
  onIncrease,
  onDecrease,
  onRemove,
  subtotal,
  deliveryFee,
  grandTotal,
  totalQuantity
}) {
  return (
    <div className="shopping-cart">
      <h3>Shopping Cart ({totalQuantity} items)</h3>
      {cartItems.length === 0 ? (
        <div className="empty-state">Your cart is empty. Add some delicious food!</div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
                onRemove={onRemove}
              />
            ))}
          </div>
          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee:</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="summary-row grand-total">
              <span>Grand Total:</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}