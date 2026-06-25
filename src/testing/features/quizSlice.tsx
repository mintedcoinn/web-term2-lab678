import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ListsState {
  lists: string[][], // хранит перемещаемые элементы каждого списка ответов
  results: number[];
}

const initialState: ListsState = {
  lists: [],
  results: []
};

const listsSlice = createSlice({
  name: 'lists',
  initialState,
  reducers: {
    addList: (state, action: PayloadAction<{ index: number; items: string[] }>) => {
      const { index, items } = action.payload;
      state.lists.splice(index, 0, items);
    },
    setDraggedItems: (state, action: PayloadAction<{ index: number; items: string[] }>) => {
      const { index, items } = action.payload;
      if (index >= 0 && index < state.lists.length) {
        state.lists[index] = items; // обновляем конкретный список
      }
    },
    setResults: (state, action: PayloadAction<number[]>) => {
      state.results = action.payload;
    },

    resetQuiz: (state) => {
      state.lists = [];
      state.results = [];
    },
  },
});

// Экспортируем действия и редьюсер
export const { addList, setDraggedItems, setResults, resetQuiz } = listsSlice.actions;
export default listsSlice.reducer;