export default function OrderList({ orders, selectedOrder, onSelectOrder }) {
  return (
    <div className="order-list">
      <h3>Order History ({orders.length})</h3>
      {orders.length === 0 ? (
        <p className="empty-state">No orders placed yet.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.orderNumber}
            className={`order-card ${selectedOrder?.orderNumber === order.orderNumber ? "selected" : ""}`}
            onClick={() => onSelectOrder(order)}
          >
            <div className="order-card-top">
              <strong>{order.orderNumber}</strong>
              <span className={`badge status-${order.status.toLowerCase()}`}>
                {order.status}
              </span>
            </div>
            <p>{order.customerInfo.name} • ${order.grandTotal.toFixed(2)}</p>
            <small>{order.createdAt}</small>
          </div>
        ))
      )}
    </div>
  );
}