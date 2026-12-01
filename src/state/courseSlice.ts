import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface CourseState {
  currentTaskId: number | null;
  activeTaskType: string | null;
  answerResult: 'correct' | 'incorrect' | null;
}

const initialState: CourseState = {
  currentTaskId: null,
  activeTaskType: null,
  answerResult: null,
};

const courseSlice = createSlice({
  name: 'course',
  initialState,
  reducers: {
    selectTask: (state, action: PayloadAction<{ id: number, type: string }>) => {
      state.currentTaskId = action.payload.id;
      state.activeTaskType = action.payload.type;
      state.answerResult = null; // Сбрасываем результат при переключении
    },
    setAnswerResult: (state, action: PayloadAction<'correct' | 'incorrect' | null>) => {
      state.answerResult = action.payload;
    }
  },
});

export const { selectTask, setAnswerResult } = courseSlice.actions;
export default courseSlice.reducer;
