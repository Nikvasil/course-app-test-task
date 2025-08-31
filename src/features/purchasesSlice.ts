import type {PayloadAction} from '@reduxjs/toolkit';
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import type {RootState} from '../stores/store.ts';
import {handlePurchase} from '../api/courseAPI';

interface PurchasesState {
    purchasedCourseIds: number[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null | undefined;
}

const initialState: PurchasesState = {
    purchasedCourseIds: [],
    status: 'idle',
    error: null,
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
    extraReducers: (builder) => {
        builder
            .addCase(purchaseCourse.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(purchaseCourse.fulfilled, (state, action: PayloadAction<number>) => {
                state.status = 'succeeded';
                const courseId = action.payload;
                if (!state.purchasedCourseIds.includes(courseId)) {
                    state.purchasedCourseIds.push(courseId);
                }
            })
            .addCase(purchaseCourse.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload as string;
            });
    },
});

export const {addPurchase} = purchasesSlice.actions;
export const selectPurchasedCourses = (state: RootState) => state.purchases.purchasedCourseIds;
export const selectPurchaseStatus = (state: RootState) => state.purchases.status;
export const selectPurchaseError = (state: RootState) => state.purchases.error;
export default purchasesSlice.reducer;