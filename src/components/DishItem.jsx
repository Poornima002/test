import { useState } from "react";

const DishItem = ({ dish, updateCart }) => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prev) => prev + 1);
    updateCart(1);
  };

  const decrement = () => {
    if (count === 0) return;
    setCount((prev) => prev - 1);
    updateCart(-1);
  };

  return (
    <div className="w-full bg-white border-b">
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "16px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                width: "12px",
                height: "12px",
                border: `2px solid ${
                  dish.dish_Type === 2 ? "green" : "red"
                }`,
              }}
            />
            <strong style={{ fontSize: "14px" }}>
              {dish.dish_name}
            </strong>
          </div>

          <div style={{ fontSize: "14px", marginTop: "4px" }}>
            {dish.dish_currency} {dish.dish_price}
          </div>

          <div style={{ fontSize: "12px", color: "#6b7280", marginTop: "4px" }}>
            {dish.dish_description}
          </div>

          {dish.addonCat?.length > 0 && (
            <div style={{ fontSize: "12px", color: "red", marginTop: "4px" }}>
              Customizations Available
            </div>
          )}

         
          <div
            style={{
              marginTop: "8px",
              background: "#16a34a",
              color: "white",
              borderRadius: "999px",
              display: "inline-flex",
              alignItems: "center",
              padding: "4px 12px",
              gap: "12px",
              fontSize: "12px",
            }}
          >
            <button onClick={decrement}>-</button>
            <span>{count}</span>
            <button onClick={increment}>+</button>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            minWidth: "140px",
            justifyContent: "flex-end",
          }}
        >
          <span style={{ fontSize: "12px", color: "#6b7280" }}>
            {dish.dish_calories} calories
          </span>

          <div
            style={{
              width: "48px",
              height: "48px",
              overflow: "hidden",
              borderRadius: "6px",
              background: "#f3f4f6",
            }}
          >
            <img
              src={dish.dish_image}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishItem;
