import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "innotees_cart_state";

const readState = () => {
  try {
    const rawState = localStorage.getItem(STORAGE_KEY);
    if (!rawState) {
      return {
        cartItems: [],
        checkoutDraft: null,
        latestOrder: null,
        orderHistory: [],
      };
    }

    const parsed = JSON.parse(rawState);

    return {
      cartItems: parsed.cartItems || [],
      checkoutDraft: parsed.checkoutDraft || null,
      latestOrder: parsed.latestOrder || null,
      orderHistory: parsed.orderHistory || [],
    };
  } catch {
    return {
      cartItems: [],
      checkoutDraft: null,
      latestOrder: null,
      orderHistory: [],
    };
  }
};

const persistState = (state) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      cartItems: state.cartItems,
      checkoutDraft: state.checkoutDraft,
      latestOrder: state.latestOrder,
      orderHistory: state.orderHistory,
    }),
  );
};

const initialState = readState();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCustomItem: (state, action) => {
      state.cartItems.push({
        ...action.payload,
        cartId: `cart_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      });
      persistState(state);
    },
    updateItemQuantity: (state, action) => {
      const { cartId, quantity } = action.payload;
      const item = state.cartItems.find((entry) => entry.cartId === cartId);

      if (!item) {
        return;
      }

      item.quantity = Math.max(1, Number(quantity) || 1);
      persistState(state);
    },
    removeItem: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (entry) => entry.cartId !== action.payload,
      );
      persistState(state);
    },
    clearCart: (state) => {
      state.cartItems = [];
      state.checkoutDraft = null;
      persistState(state);
    },
    setCheckoutDraft: (state, action) => {
      state.checkoutDraft = action.payload;
      persistState(state);
    },
    completeOrder: (state, action) => {
      if (!state.cartItems.length || !state.checkoutDraft) {
        return;
      }

      const subtotal = state.cartItems.reduce(
        (total, item) => total + item.unitPrice * item.quantity,
        0,
      );
      const shippingCost = state.checkoutDraft.shippingCost || 0;

      const order = {
        id: `INV-${Date.now().toString().slice(-8)}`,
        createdAt: new Date().toISOString(),
        items: state.cartItems,
        checkout: state.checkoutDraft,
        subtotal,
        shippingCost,
        total: subtotal + shippingCost,
        paymentStatus: "paid",
        paymentDetail: action.payload,
      };

      state.latestOrder = order;
      state.orderHistory.unshift(order);
      state.cartItems = [];
      state.checkoutDraft = null;
      persistState(state);
    },
  },
});

export const {
  addCustomItem,
  updateItemQuantity,
  removeItem,
  clearCart,
  setCheckoutDraft,
  completeOrder,
} = cartSlice.actions;

export default cartSlice.reducer;
