const STATUS_OPTIONS = ["Pending", "Preparing", "Completed", "Cancelled"];

export default function OrderDetails({ order, onUpdateStatus }) {
  if (!order) {
    return <div className="order-details empty-state">Select an order from the left to view details.</div>;
  }

  return (
    <div className="order-details">
      <div className="details-header">
        <h3>Order {order.orderNumber}</h3>
        <span className={`badge status-${order.status.toLowerCase()}`}>{order.status}</span>
      </div>

      <div className="admin-box">
        <label htmlFor="status-select"><strong>Admin Demo - Change Status: </strong></label>
        <select
          id="status-select"
          value={order.status}
          onChange={(e) => onUpdateStatus(order.orderNumber, e.target.value)}
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
      </div>

      <div className="customer-summary">
        <p><strong>Customer:</strong> {order.customerInfo.name}</p>
        <p><strong>Phone:</strong> {order.customerInfo.phone}</p>
        <p><strong>Address:</strong> {order.customerInfo.address}</p>
        <p><strong>Payment:</strong> {order.customerInfo.paymentMethod}</p>
        {order.customerInfo.note && <p><strong>Note:</strong> {order.customerInfo.note}</p>}
      </div>

      <h4>Ordered Items</h4>
      <ul className="details-items">
        {order.items.map((item) => (
          <li key={item.id}>
            <span>{item.name} × {item.quantity}</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>

      <div className="cart-summary">
        <div className="summary-row"><span>Subtotal:</span><span>${order.subtotal.toFixed(2)}</span></div>
        <div className="summary-row"><span>Delivery Fee:</span><span>${order.deliveryFee.toFixed(2)}</span></div>
        <div className="summary-row grand-total"><span>Grand Total:</span><span>${order.grandTotal.toFixed(2)}</span></div>
      </div>
    </div>
  );
}