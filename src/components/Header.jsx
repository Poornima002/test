const Header = ({ cartCount }) => {
  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        
       
        <h1 className="text-base md:text-lg font-semibold text-gray-800">
          UNI Resto Cafe
        </h1>

       
        <div className="flex items-center gap-3">
          
          
          <span className="hidden md:block text-sm text-gray-600">
            My Orders
          </span>

          
          <div className="relative">
            <span className="text-xl">🛒</span>

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;
