import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./features/auth/authSlice";
import donationSlice from "./features/donation/donationSlice";
import bloodRequestSlice from "./features/bloodRequest/bloodRequestSlice";
import inventorySlice from "./features/inventory/inventorySlice";

const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    donation: donationSlice.reducer,
    bloodRequest: bloodRequestSlice.reducer,
    inventory: inventorySlice.reducer,
  },
});

export default store;

