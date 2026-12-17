import FoodCard from "./FoodCard";

const CATEGORY_ORDER = ["Food", "Drink", "Dessert"];

export default function FoodMenu({ foods, selectedCategory, onAddToCart }) {
  if (foods.length === 0) {
    return <p className="empty-state">No food items match your search or filter.</p>;
  }

  if (selectedCategory && selectedCategory !== "All") {
    return (
      <div className="food-grid">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} onAddToCart={onAddToCart} />
        ))}
      </div>
    );
  }

  const groupedFoods = foods.reduce((groups, food) => {
    const cat = food.category || "Food";
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(food);
    return groups;
  }, {});

  const orderedCategories = [
    ...CATEGORY_ORDER.filter((cat) => groupedFoods[cat]?.length),
    ...Object.keys(groupedFoods).filter((cat) => !CATEGORY_ORDER.includes(cat))
  ];

  return (
    <div className="menu-sections">
      {orderedCategories.map((category) => (
        <section key={category} className="menu-section-group">
          <h3 className="menu-section-title">{category}</h3>
          <div className="food-grid">
            {groupedFoods[category].map((food) => (
              <FoodCard key={food.id} food={food} onAddToCart={onAddToCart} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}