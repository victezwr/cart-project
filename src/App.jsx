import { useState } from 'react';
import './App.css';
import Product from './components/Product';
import Cart from './components/Cart';
import ConfirmOrder from './components/Confirmoder';
import data from "./data.json";


const App = () => {

  const [cart, setCart] = useState([]);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const openConfirm = () =>  setIsConfirmOpen(true);
  const closeConfirm = () =>  setIsConfirmOpen(false);

  const restartOrder = () => {
    setCart([]);
    closeConfirm();
  }
 
  function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
      // If the item already exists in the cart, increase its quantity
      setCart(cart.map(item =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { id: productId, quantity: 1 }]);
    }
  }
  
  function increaseQuantity(productId) {
    setCart(cart => cart.map(item => item.id === productId
      ? {...item, quantity: item.quantity + 1}
      : item
    ));
  }

  function decreaseQuantity(productId) {
    setCart(cart => 
      cart
        .map(item => 
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0) // Remove item if quantity is 0
    );
  }

    const orderTotal = cart.reduce((sum, cartItem) => {
    const product = data.find(p => p.id === cartItem.id);
    return sum + product.price * cartItem.quantity;
  }, 0);
  return (
    <div className="App bg-[hsl(20,50%,98%)] min-h-screen">
      <div className="container grid grid-cols-1 lg:grid-cols-[3fr_1fr] gap-8 pt-10 justify-center px-10 relative">
      <Product data={data} cart={cart} setCart={setCart} addToCart={addToCart} increaseQuantity={increaseQuantity} decreaseQuantity={decreaseQuantity} />
      <Cart cart={cart} setCart={setCart} data={data} orderTotal={orderTotal} onConfirm={openConfirm} />
      </div>
      <ConfirmOrder cart={cart} data={data} orderTotal={orderTotal} isOpen={isConfirmOpen} onClose={closeConfirm} restartOrder={restartOrder} />
    </div>
  );
};

export default App;