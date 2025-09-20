import { motion, AnimatePresence } from "framer-motion";

const Cart = ({ cart, data, setCart, orderTotal, onConfirm }) => {
  const hasItems = cart && cart.some((item) => item.quantity > 0);
  const totalQuantity = cart
    ? cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  function removeFromCart(productId) {
    setCart((cart) => cart.filter((item) => item.id !== productId));
  }

  return (
    <>
      {hasItems ? (
        <div className="bg-white rounded-lg p-5 shadow-md mb-5 flex flex-col gap-10 justify-items-start lg:absolute lg:top-10 lg:right-10 lg:w-[250px] xl:w-[350px]">
          <h1 className="font-bold text-xl text-[hsl(14,86%,42%)]">
            Your Cart ({totalQuantity})
          </h1>

          <div>
            <div className="flex flex-col gap-5">
              <AnimatePresence>
                {cart.map((item) => {
                  const product = data.find((p) => p.id === item.id);
                  const subtotal = product.price * item.quantity;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30
                      }}

                    >
                      <div className="flex justify-between items-center">
                        <div className="flex flex-col gap-1">
                          <p className="font-semibold text-[13px]">
                            {product.name}
                          </p>
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-[hsl(14,86%,42%)] text-[13px] mr-1">
                              x{item.quantity}
                            </span>
                            <span className="text-[hsl(7,20%,60%)] text-[12px]">
                              @ {product.price.toFixed(2)}
                            </span>
                            <span className="text-[hsl(7,20%,60%)] text-[12px] font-semibold">
                              ${subtotal.toFixed(2)}
                            </span>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.id)}>
                          <svg
                            className="border-1 border-[hsl(7,20%,60%)] rounded-full cursor-pointer w-4 h-4 p-[3px]"
                            xmlns="http://www.w3.org/2000/svg"
                            width="10"
                            height="10"
                            fill="none"
                            viewBox="0 0 10 10"
                          >
                            <path
                              fill="#CAAFA7"
                              d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"
                            />
                          </svg>
                        </button>
                      </div>
                      <hr className="border-t border-[hsl(10,29%,92%)] w-full my-2" />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-center mb-2">
              <p className="text-[hsl(12,2%,53%)] text-[14px]">Order Total</p>
              <p className="font-bold text-lg">${orderTotal.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2 text-[hsl(12,2%,53%)] text-[13px] justify-center bg-[hsl(20,50%,98%)] py-5 rounded-lg">
              <svg
                className="w-4"
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="20"
                fill="none"
                viewBox="0 0 21 20"
              >
                <path
                  fill="#1EA575"
                  d="M8 18.75H6.125V17.5H8V9.729L5.803 8.41l.644-1.072 2.196 1.318a1.256 1.256 0 0 1 .607 1.072V17.5A1.25 1.25 0 0 1 8 18.75Z"
                />
                <path
                  fill="#1EA575"
                  d="M14.25 18.75h-1.875a1.25 1.25 0 0 1-1.25-1.25v-6.875h3.75a2.498 2.498 0 0 0 2.488-2.747 2.594 2.594 0 0 0-2.622-2.253h-.99l-.11-.487C13.283 3.56 11.769 2.5 9.875 2.5a3.762 3.762 0 0 0-3.4 2.179l-.194.417-.54-.072A1.876 1.876 0 0 0 5.5 5a2.5 2.5 0 1 0 0 5v1.25a3.75 3.75 0 0 1 0-7.5h.05a5.019 5.019 0 0 1 4.325-2.5c2.3 0 4.182 1.236 4.845 3.125h.02a3.852 3.852 0 0 1 3.868 3.384 3.75 3.75 0 0 1-3.733 4.116h-2.5V17.5h1.875v1.25Z"
                />
              </svg>
              <p>
                This is a <span className="font-semibold">carbon neutral</span>{" "}
                delivery.
              </p>
            </div>
            <button
              className="bg-[hsl(14,86%,42%)] text-white font-semibold text-[13px] py-3 px-4 rounded-3xl cursor-pointer transform transition-all duration-200 hover:scale-101"
              onClick={onConfirm}
            >
              Confirm Order
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg p-5 shadow-md max-h-[968px] h-[290px] mb-5 flex flex-col gap-10">
          <h1 className="font-bold text-xl text-[hsl(14,86%,42%)]">
            Your Cart (0)
          </h1>
          <div className="flex flex-col justify-center items-center gap-4">
            <img
              src="/images/illustration-empty-cart.svg"
              alt="empty cart illustration"
            />
            <p className="text-[hsl(12,2%,53%)] font-semibold text-[11px]">
              Your added items will appear here.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
