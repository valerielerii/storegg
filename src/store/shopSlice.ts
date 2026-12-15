import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

type ShopState = { coins: number; owned: Product[] };

const initialState: ShopState = { coins: 100, owned: [] };

// Harga FakeStoreAPI (dolar) diubah jadi coin: setengahnya, minimal 5 coin.
export const toCoins = (price: number) => Math.max(5, Math.round(price / 2));

const shopSlice = createSlice({
  name: "shop",
  initialState,
  reducers: {
    buyProduct(state, action: PayloadAction<Product>) {
      const p = action.payload;
      const cost = toCoins(p.price);
      if (state.owned.some((o) => o.id === p.id) || state.coins < cost) return;
      state.coins -= cost;
      state.owned.push(p);
    },
    sellProduct(state, action: PayloadAction<number>) {
      const p = state.owned.find((o) => o.id === action.payload);
      if (!p) return;
      state.coins += toCoins(p.price);
      state.owned = state.owned.filter((o) => o.id !== action.payload);
    },
    addCoins(state, action: PayloadAction<number>) {
      state.coins += action.payload;
    },
  },
});

export const { buyProduct, sellProduct, addCoins } = shopSlice.actions;
export default shopSlice.reducer;
