export default function Navbar({ cartCount, activeTab, setActiveTab }) {
  return (
    <header className="navbar">
      <div className="navbar-brand" onClick={() => setActiveTab("menu")}>
        <h2>🍜 Dana Online Shop </h2>
      </div>
      <nav className="navbar-links">
        <button
          className={`nav-btn ${activeTab === "menu" ? "active" : ""}`}
          onClick={() => setActiveTab("menu")}
        >
          Menu & Cart ({cartCount})
        </button>
        <button
          className={`nav-btn ${activeTab === "orders" ? "active" : ""}`}
          onClick={() => setActiveTab("orders")}
        >
          Order History
        </button>
      </nav>
    </header>
  );
}