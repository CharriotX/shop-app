import { useCartStore } from "@/store/cartStore";
import { act } from "react";
import { describe, it, expect, beforeEach } from "vitest";

const mockProduct = {
  id: 1,
  title: "Test Product",
  price: 100,
  image: "test.jpg",
};

describe("Cart Store - Simple Tests", () => {
  beforeEach(() => {
    act(() => {
      useCartStore.getState().clearCart();
    });
  });

  it("adds product to cart", () => {
    let items;

    act(() => {
      useCartStore.getState().addItem(mockProduct);
    });

    items = useCartStore.getState().items;

    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(1);
  });

  it("calculates total price", () => {
    const { addItem, getTotalPrice } = useCartStore.getState();

    addItem(mockProduct);
    addItem(mockProduct);

    expect(getTotalPrice()).toBe(200);
  });
});
