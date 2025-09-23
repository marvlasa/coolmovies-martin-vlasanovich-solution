import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ReviewForm {
  title: string;
  body: string;
  rating: number;
}

interface ReviewsState {
  reviewForm: ReviewForm;
  isDialogOpen: boolean;
  submitting: boolean;
  submitError: string | null;
}

const initialState: ReviewsState = {
  reviewForm: {
    title: '',
    body: '',
    rating: 0,
  },
  isDialogOpen: false,
  submitting: false,
  submitError: null,
};

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    setReviewForm: (state, action: PayloadAction<Partial<ReviewForm>>) => {
      state.reviewForm = { ...state.reviewForm, ...action.payload };
    },
    resetReviewForm: (state) => {
      state.reviewForm = initialState.reviewForm;
    },
    setDialogOpen: (state, action: PayloadAction<boolean>) => {
      state.isDialogOpen = action.payload;
      if (!action.payload) {
        state.reviewForm = initialState.reviewForm;
        state.submitError = null;
      }
    },
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.submitting = action.payload;
    },
    setSubmitError: (state, action: PayloadAction<string | null>) => {
      state.submitError = action.payload;
      state.submitting = false;
    },
    reviewSubmittedSuccessfully: (state) => {
      state.submitting = false;
      state.submitError = null;
      state.isDialogOpen = false;
      state.reviewForm = initialState.reviewForm;
    },
  },
});

export const {
  setReviewForm,
  resetReviewForm,
  setDialogOpen,
  setSubmitting,
  setSubmitError,
  reviewSubmittedSuccessfully,
} = reviewsSlice.actions;

export default reviewsSlice.reducer;
