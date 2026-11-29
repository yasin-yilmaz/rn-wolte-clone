import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import zustandStorage from "@/utils/zustandStorage";

import type { Dish } from "@/data/restaurant_menu";
import { Restaurant } from "@/data/restaurants";

export type TCartItem = {
  dish: Dish;
  quantity: number;
};

type TCartStore = {
  items: TCartItem[];
  selectedRestaurant: Restaurant | null;

  total: number;
  totalItems: number;

  setSelectedRestaurant: (restaurant: Restaurant) => void;

  addItem: (dish: Dish, quantity?: number) => void;
  removeItem: (dishId: number) => void;
  incrementItem: (dishId: number) => void;
  decrementItem: (dishId: number) => void;

  clearCart: () => void;

  getItemQuantity: (dishId: number) => void;
};

const calculateTotal = (items: TCartItem[]) => {
  return items.reduce((total, currentItem) => {
    total += currentItem.dish.price * currentItem.quantity;
    return total;
  }, 0);
};

const calculateTotalItems = (items: TCartItem[]) => {
  return items.reduce((total, currentItem) => {
    total += currentItem.quantity;
    return total;
  }, 0);
};

export const useCartStore = create<TCartStore>()(
  persist(
    (set, get) => {
      return {
        items: [],
        total: 0,
        totalItems: 0,
        selectedRestaurant: null,

        setSelectedRestaurant: (restaurant: Restaurant) =>
          set({ selectedRestaurant: restaurant }),

        addItem: (dish, quantity = 1) =>
          set((state) => {
            const existingItem = state.items.find(
              (item) => item.dish.id === dish.id,
            );

            let newItems: TCartItem[];

            if (existingItem) {
              newItems = state.items.map((item) =>
                item.dish.id === dish.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              );
            } else {
              newItems = [...state.items, { dish, quantity }];
            }

            return {
              items: newItems,
              total: calculateTotal(newItems),
              totalItems: calculateTotalItems(newItems),
            };
          }),

        removeItem: (dishId: number) =>
          set((state) => {
            const newItems = state.items.filter(
              (item) => item.dish.id !== dishId,
            );
            return {
              items: newItems,
              total: calculateTotal(newItems),
              totalItems: calculateTotalItems(newItems),
            };
          }),
        incrementItem: (dishId: number) =>
          set((state) => {
            const newItems = state.items.map((item) =>
              item.dish.id === dishId
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            );
            return {
              items: newItems,
              total: calculateTotal(newItems),
              totalItems: calculateTotalItems(newItems),
            };
          }),

        decrementItem: (dishId: number) =>
          set((state) => {
            const existingItem = state.items.find(
              (item) => item.dish.id === dishId,
            );
            if (!existingItem) return state;

            let newItems: TCartItem[];
            if (existingItem.quantity <= 1) {
              // Remove item if quantity would be 0
              newItems = state.items.filter((item) => item.dish.id !== dishId);
            } else {
              // Decrease quantity
              newItems = state.items.map((item) =>
                item.dish.id === dishId
                  ? { ...item, quantity: item.quantity - 1 }
                  : item,
              );
            }

            return {
              items: newItems,
              total: calculateTotal(newItems),
              totalItems: calculateTotalItems(newItems),
            };
          }),

        clearCart: () =>
          set({ items: [], total: 0, totalItems: 0, selectedRestaurant: null }),

        getItemQuantity: (dishId: number) => {
          const item = get().items.find((item) => item.dish.id === dishId);
          return item ? item.quantity : 0;
        },
      };
    },
    {
      name: "cart",
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
);
