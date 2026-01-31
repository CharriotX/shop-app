import { Product } from "@/types";
import { Button } from "./ui/Button";
import { FaCartPlus, FaCheck, FaStar } from "react-icons/fa";
import { useCartStore } from "../store/cartStore";
import toast from "react-hot-toast";

type Props = {
  product: Product;
};

export const ProductCard = ({ product }: Props) => {
  const { items, addItem } = useCartStore();
  const isInCart = items.some((item) => item.product.id === product.id);
  const isOutOfStock = product.rating.count < 1;

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`Added ${product.title} to cart!`);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
      <div className="relative p-4 flex items-center justify-center bg-white h-48">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
        {isOutOfStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
            Out of Stock
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">
          {product.title}
        </h3>
        <div className="flex items-center mb-2">
          <div className="flex items-center mr-4">
            <FaStar className="text-yellow-500 mr-1" />
            <span className="text-sm">
              {product.rating.rate} ({product.rating.count})
            </span>
          </div>
          <span className="text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ${product.price.toFixed(2)}
          </span>
          <Button
            onClick={handleAddToCart}
            disabled={isOutOfStock || isInCart}
            className="flex items-center gap-2"
          >
            {isInCart ? (
              <>
                <FaCheck /> In Cart
              </>
            ) : (
              <>
                <FaCartPlus /> Add to Cart
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};
