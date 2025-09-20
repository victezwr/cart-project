import { motion, AnimatePresence } from "framer-motion";

const ConfirmOrder = ({ cart, data, orderTotal, isOpen, onClose, restartOrder }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="overlay"
          className="fixed inset-0 bg-black/50 flex justify-center z-50 items-end md:items-center"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            key="modal"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
            className="rounded-md shadow-md mb-2 flex flex-col bg-white rounded-t-2xl p-6
                       w-full max-w-md overflow-y-auto
                       md:h-auto md:rounded-lg"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="mb-5">
              <svg className="mb-3" width="40" height="40" viewBox="0 0 48 48" fill="none">
                <path
                  d="M21 32.121L13.5 24.6195L15.6195 22.5L21 27.879L32.3775 16.5L34.5 18.6225L21 32.121Z"
                  fill="#1EA575"
                />
                <path
                  d="M24 3C19.8466 3 15.7865 4.23163 12.333 6.53914C8.8796 8.84665 6.18798 12.1264 4.59854 15.9636C3.0091 19.8009 2.59323 24.0233 3.40352 28.0969C4.21381 32.1705 6.21386 35.9123 9.15077 38.8492C12.0877 41.7861 15.8295 43.7862 19.9031 44.5965C23.9767 45.4068 28.1991 44.9909 32.0364 43.4015C35.8736 41.812 39.1534 39.1204 41.4609 35.667C43.7684 32.2135 45 28.1534 45 24C45 18.4305 42.7875 13.089 38.8493 9.15076C34.911 5.21249 29.5696 3 24 3ZM24 42C20.4399 42 16.9598 40.9443 13.9997 38.9665C11.0397 36.9886 8.73256 34.1774 7.37018 30.8883C6.0078 27.5992 5.65134 23.98 6.34587 20.4884C7.04041 16.9967 8.75474 13.7894 11.2721 11.2721C13.7894 8.75473 16.9967 7.0404 20.4884 6.34587C23.98 5.65133 27.5992 6.00779 30.8883 7.37017C34.1774 8.73255 36.9886 11.0397 38.9665 13.9997C40.9443 16.9598 42 20.4399 42 24C42 28.7739 40.1036 33.3523 36.7279 36.7279C33.3523 40.1036 28.7739 42 24 42Z"
                  fill="#1EA575"
                />
              </svg>

              <h1 className="font-bold text-[1.8rem]">Order Confirmed</h1>
              <p className="text-[hsl(12,2%,53%)] text-[12px]">
                We hope you enjoy your food.
              </p>
            </div>

            <div className="bg-[hsl(20,50%,98%)] rounded-lg p-4 mb-5">
              {cart.map((item) => {
                const product = data.find((product) => product.id === item.id);
                const subtotal = product.price * item.quantity;
                return (
                  <div
                    key={item.id}
                    className="flex justify-between items-center my-2 pt-2"
                  >
                    <div className="flex flex-row justify-between items-center w-full">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image.thumbnail}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-md"
                        />
                        <div>
                          <p className="font-semibold text-[13px]">{product.name}</p>
                          <span className="font-semibold text-[hsl(14,86%,42%)] text-[13px] mr-1">
                            x{item.quantity}
                          </span>
                          <span className="text-[hsl(7,20%,60%)] text-[12px] pl-3">
                            @ {product.price.toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-[12px] font-semibold">
                          ${subtotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="flex justify-between items-center mt-7 mb-1">
                <p className="text-[hsl(12,2%,53%)] text-[12px]">Order Total</p>
                <p className="font-bold text-lg">${orderTotal.toFixed(2)}</p>
              </div>
            </div>

            <button
              className="bg-[hsl(14,86%,42%)] text-white rounded-full py-3 px-4 text-[13px]"
              onClick={restartOrder}
            >
              Start New Order
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmOrder;
