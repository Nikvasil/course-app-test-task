import {configureStore} from '@reduxjs/toolkit';
import purchasesReducer from '../features/purchasesSlice.ts';

export const store = configureStore({
    reducer: {
        purchases: purchasesReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;