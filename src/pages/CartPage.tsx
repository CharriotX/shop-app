import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";
import { Button } from "../components/ui/Button";
import { FaTrash, FaPlus, FaMinus, FaShoppingBag } from "react-icons/fa";
import toast from "react-hot-toast";

export const CartPage = () => {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } =
    useCartStore();

  const handleQuantityChange = (productId: number, change: number) => {
    const item = items.find((item) => item.product.id === productId);
    if (item) {
      const newQuantity = item.quantity + change;
      updateQuantity(productId, newQuantity);
    }
  };

  const handleClearCart = () => {
    clearCart();
    toast.success("Cart cleared!");
  };

  const handleCheckout = () => {
    toast.success("Checkout completed!");
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <FaShoppingBag className="text-gray-400 text-6xl mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Add some products to your cart
        </p>
        <Link to="/">
          <Button>To product page</Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Shopping Cart</h1>
        <Button
          variant="primary"
          onClick={handleClearCart}
          className="flex items-center gap-2"
        >
          <FaTrash /> Clear Cart
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center p-4 border-b dark:border-gray-700 last:border-0"
              >
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="w-20 h-20 object-contain bg-white rounded"
                />
                <div className="ml-4 flex-grow">
                  <h3 className="font-semibold line-clamp-2">
                    {item.product.title}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-bold text-lg">
                    ${item.product.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleQuantityChange(item.product.id, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <FaMinus />
                    </button>
                    <span className="w-12 text-center font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(item.product.id, 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                      <FaPlus />
                    </button>
                  </div>
                  <div className="text-right min-w-24">
                    <div className="font-bold text-lg">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      removeItem(item.product.id);
                      toast.success("Removed from cart");
                    }}
                    className="text-red-500 hover:text-red-700 ml-4"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between pt-3">
                <span className="font-bold">Total</span>
                <span className="font-bold text-xl">
                  ${getTotalPrice().toFixed(2)}
                </span>
              </div>
            </div>
            <Button
              onClick={handleCheckout}
              className="w-full text-lg py-3 mb-4"
            >
              Buy
            </Button>
            <Link to="/">
              <Button variant="outline" className="w-full">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
