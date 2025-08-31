import {configureStore} from '@reduxjs/toolkit';
import purchasesReducer from '../features/purchasesSlice.ts';
import authReducer from '../features/authSlice';

export const store = configureStore({
    reducer: {
        purchases: purchasesReducer,
        auth: authReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;