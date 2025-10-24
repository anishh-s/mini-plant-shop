import { configureStore, createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [], count: 0 },
  reducers: {
    add: (state, action) => {
      state.items.push(action.payload);
      state.count++;
    },
    remove: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
      state.count--;
    },
  },
});

export const { add, remove } = cartSlice.actions;
export const store = configureStore({ reducer: { cart: cartSlice.reducer } });
