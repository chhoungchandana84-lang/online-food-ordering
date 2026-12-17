export default function CheckoutForm({
  customerInfo,
  setCustomerInfo,
  formErrors,
  onSubmitOrder,
  isCartEmpty,
  lastOrderNumber
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="checkout-section">
      <h3>Checkout Details</h3>

      {lastOrderNumber && (
        <div className="success-banner">
          Order placed successfully! Your Order Number is <strong>{lastOrderNumber}</strong>.
        </div>
      )}

      {formErrors.cart && <p className="error-text">{formErrors.cart}</p>}

      <form onSubmit={onSubmitOrder} className="checkout-form" noValidate>
        <div className="form-group">
          <label>Customer Name *</label>
          <input
            type="text"
            name="name"
            value={customerInfo.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />
          {formErrors.name && <span className="error-text">{formErrors.name}</span>}
        </div>

        <div className="form-group">
          <label>Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={customerInfo.phone}
            onChange={handleChange}
            placeholder="e.g. 012345678"
          />
          {formErrors.phone && <span className="error-text">{formErrors.phone}</span>}
        </div>

        <div className="form-group">
          <label>Delivery Address *</label>
          <textarea
            name="address"
            rows="2"
            value={customerInfo.address}
            onChange={handleChange}
            placeholder="Street, Sangkat, Khan..."
          />
          {formErrors.address && <span className="error-text">{formErrors.address}</span>}
        </div>

        <div className="form-group">
          <label>Payment Method *</label>
          <select
            name="paymentMethod"
            value={customerInfo.paymentMethod}
            onChange={handleChange}
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="Bank Transfer">Bank Transfer</option>
          </select>
        </div>

        <div className="form-group">
          <label>Order Note (Optional)</label>
          <input
            type="text"
            name="note"
            value={customerInfo.note}
            onChange={handleChange}
            placeholder="Less spicy, extra utensils..."
          />
        </div>

        <button type="submit" className="btn-submit" disabled={isCartEmpty}>
          Place Order
        </button>
      </form>
    </div>
  );
}