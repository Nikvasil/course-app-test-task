import type {PayloadAction} from '@reduxjs/toolkit';
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import type {RootState} from '../stores/store.ts';
import {handlePurchase} from '../api/courseAPI';

interface PurchasesState {
    purchasedCourseIds: number[];
}

const initialState: PurchasesState = {
    purchasedCourseIds: [],
};

export const purchaseCourse = createAsyncThunk(
    'purchases/purchaseCourse',
    async (courseId: number, {rejectWithValue}) => {
        try {
            await handlePurchase();
            return courseId;
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

export const purchasesSlice = createSlice({
    name: 'purchases',
    initialState,
    reducers: {
        addPurchase: (state, action: PayloadAction<number>) => {
            const courseId = action.payload;
            if (!state.purchasedCourseIds.includes(courseId)) {
                state.purchasedCourseIds.push(courseId);
            }
        },
    },
});

export const {addPurchase} = purchasesSlice.actions;
export const selectPurchasedCourses = (state: RootState) => state.purchases.purchasedCourseIds;
export default purchasesSlice.reducer;