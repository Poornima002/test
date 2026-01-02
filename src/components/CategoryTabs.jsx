const CategoryTabs = ({ categories, active, setActive }) => {
  return (
    <div className="w-full bg-white border-b">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-10">
          {categories.map((cat) => (
            <button
              key={cat.menu_category_id}
              onClick={() => setActive(cat.menu_category)}
              className={`pb-3 text-sm font-medium whitespace-nowrap ${
                active === cat.menu_category
                  ? "text-red-500 border-b-2 border-red-500"
                  : "text-gray-500"
              }`}
            >
              {cat.menu_category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryTabs;
