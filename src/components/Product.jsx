
const Product = ({ data, addToCart, cart, increaseQuantity, decreaseQuantity }) => {
  return (
    <div>
      <h1 className="font-bold text-2xl">Desserts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 mb-12">
        {data.map((item) => {
          const cartItem = cart.find(product => product.id === item.id);
          return (
            <div key={item.id}>
              <div className="relative">
                <span>
                <picture className="rounded-lg overflow-hidden">
                  <source media="(min-width:1024px)" srcSet={item.image.desktop} />
                  <source media="(min-width:768px)" srcSet={item.image.tablet} />
                  <img
                    src={item.image.mobile}
                    alt={item.name}
                    className="rounded-md focus:outline-[hsl(14,86%,42%)]  focus:ring-[hsl(14,86%,42%)] w-full h-auto"
                    tabIndex={0}
                  />
                </picture>
                </span>
                {!cartItem ? (
                  <button
                    onClick={() => {
                      addToCart(item.id);
                    }}
                    className="flex items-center gap-2 bg-white rounded-3xl border-[hsl(14,86%,42%)] border-1 px-3 absolute top-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[130px] py-[6px] cursor-pointer hover:scale-105 transition-all duration-300">
                    <img
                      src="/images/icon-add-to-cart.svg"
                      alt="cart icon"
                      className="w-[20px] h-[16px]"
                      aria-hidden="true"  
                    />
                    <p className="font-semibold text-[12px]">Add to Cart</p>
                  </button>
                ) : (
                  <div className="flex items-center bg-[hsl(14,86%,42%)] rounded-3xl border-[hsl(14,86%,42%)] border-1 px-3 absolute top-[100%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[130px] py-[10px] justify-between">
                    <button className="cursor-pointer" onClick={() => increaseQuantity(item.id)}>
                      <svg className="hover:bg-white hover:fill-[hsl(14,86%,42%)] border-1 border-white rounded-full cursor-pointer w-4 h-4 p-1" xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="#fff" viewBox="0 0 10 10"><path className="hover:bg-[hsl(14,86%,42%)]" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z" /></svg>
                    </button>
                    <span className="text-white text-[11px]">{cartItem.quantity}</span>
                    <button className="cursor-pointer" onClick={() => decreaseQuantity(item.id)}><svg className="hover:bg-white border-1 hover:fill-[hsl(14,86%,42%)] border-white rounded-full w-4 h-4 p-1" xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="#fff" viewBox="0 0 10 2"><path d="M0 .375h10v1.25H0V.375Z" className="hover:fill-[hsl(14,86%,42%)]" /></svg></button>
                  </div>
                )}
              </div>
              <div className="mt-7">
                <p className="text-[hsl(12,2%,53%)] text-[11px] md:text-[12px] lg:text-[13px]">
                  {item.category}
                </p>
                <p className="font-semibold text-[13px] md:text-[14px] lg:text-[15px]">
                  {item.name}
                </p>
                <p className="text-[hsl(14,86%,42%)] font-semibold text-[11px] md:text-[12px] lg:text-[13px]">
                  ${item.price.toFixed(2)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Product;