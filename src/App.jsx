import { useState, useEffect } from "react";
import { initialFoods } from "./data/foods";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import FoodMenu from "./components/FoodMenu";
import ShoppingCart from "./components/ShoppingCart";
import CheckoutForm from "./components/CheckoutForm";
import OrderList from "./components/OrderList";
import OrderDetails from "./components/OrderDetails";
import "./styles/global.css";
import "./styles/menu.css";
import "./styles/cart.css";

const DELIVERY_FEE = 1.0;

export default function App() {
  const [foods] = useState(initialFoods);
  const [activeTab, setActiveTab] = useState("menu");

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("food_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("food_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "Cash on Delivery",
    note: ""
  });
  const [formErrors, setFormErrors] = useState({});
  const [lastOrderNumber, setLastOrderNumber] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    localStorage.setItem("food_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("food_orders", JSON.stringify(orders));
  }, [orders]);

  const filteredFoods = foods.filter((food) => {
    const matchesCategory = selectedCategory === "All" || food.category === selectedCategory;
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (food) => {
    if (!food.available) return;
    setLastOrderNumber("");
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === food.id);
      if (existing) {
        return prev.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...food, quantity: 1 }];
    });
  };

  const handleIncrease = (id) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const handleDecrease = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = cartItems.length > 0 ? DELIVERY_FEE : 0;
  const grandTotal = subtotal + deliveryFee;

  const validateForm = () => {
    const errors = {};
    if (cartItems.length === 0) {
      errors.cart = "Cannot checkout with an empty cart.";
    }
    if (!customerInfo.name.trim()) {
      errors.name = "Customer name is required.";
    }
    if (!customerInfo.phone.trim()) {
      errors.phone = "Phone number is required.";
    } else if (!/^[0-9+\s-]{8,15}$/.test(customerInfo.phone.trim())) {
      errors.phone = "Please enter a valid phone number (8-15 digits).";
    }
    if (!customerInfo.address.trim()) {
      errors.address = "Delivery address is required.";
    }
    return errors;
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const errors = validateForm();
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) return;

    const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;
    const newOrder = {
      orderNumber,
      customerInfo: { ...customerInfo },
      items: [...cartItems],
      subtotal,
      deliveryFee,
      grandTotal,
      status: "Pending",
      createdAt: new Date().toLocaleString()
    };

    setOrders((prev) => [newOrder, ...prev]);
    setSelectedOrder(newOrder);
    setLastOrderNumber(orderNumber);
    setCartItems([]);
    setCustomerInfo({
      name: "",
      phone: "",
      address: "",
      paymentMethod: "Cash on Delivery",
      note: ""
    });
  };

  const handleUpdateOrderStatus = (orderNumber, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.orderNumber === orderNumber ? { ...order, status: newStatus } : order
      )
    );
    if (selectedOrder?.orderNumber === orderNumber) {
      setSelectedOrder((prev) => ({ ...prev, status: newStatus }));
    }
  };

  return (
    <div className="app-container">
      <Navbar cartCount={totalQuantity} activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "menu" ? (
        <main className="main-layout">
          <section className="menu-section">
            <div className="filter-controls">
              <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
              <CategoryFilter
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>
            <FoodMenu
              foods={filteredFoods}
              selectedCategory={selectedCategory}
              onAddToCart={handleAddToCart}
            />
          </section>

          <aside className="sidebar-section">
            <ShoppingCart
              cartItems={cartItems}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              onRemove={handleRemove}
              subtotal={subtotal}
              deliveryFee={deliveryFee}
              grandTotal={grandTotal}
              totalQuantity={totalQuantity}
            />
            <CheckoutForm
              customerInfo={customerInfo}
              setCustomerInfo={setCustomerInfo}
              formErrors={formErrors}
              onSubmitOrder={handleSubmitOrder}
              isCartEmpty={cartItems.length === 0}
              lastOrderNumber={lastOrderNumber}
            />
          </aside>
        </main>
      ) : (
        <main className="orders-layout">
          <OrderList
            orders={orders}
            selectedOrder={selectedOrder}
            onSelectOrder={setSelectedOrder}
          />
          <OrderDetails
            order={selectedOrder}
            onUpdateStatus={handleUpdateOrderStatus}
          />
        </main>
      )}
    </div>
  );
}