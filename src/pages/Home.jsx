import { useEffect, useState } from "react";
import { getMenu } from "../services/api";
import Header from "../components/Header";
import CategoryTabs from "../components/CategoryTabs";
import DishItem from "../components/DishItem";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [active, setActive] = useState("");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    getMenu()
      .then((data) => {
        if (data && data.length > 0) {
          setCategories(data);
          setActive(data[0].menu_category);
        }
      })
      .catch(console.error);
  }, []);

  const updateCart = (val) => {
    setCartCount((c) => Math.max(0, c + val));
  };

  const currentCategory = categories.find(
    (cat) => cat.menu_category === active
  );

  return (
    <div className="w-full bg-white min-h-screen">
     
      <Header cartCount={cartCount} />


      <CategoryTabs
        categories={categories}
        active={active}
        setActive={setActive}
      />

      
      <div className="w-full">
        {currentCategory?.category_dishes.map((dish) => (
          <DishItem
            key={dish.dish_id}
            dish={dish}
            updateCart={updateCart}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
