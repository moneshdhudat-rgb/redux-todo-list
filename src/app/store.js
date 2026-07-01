import { configureStore } from "@reduxjs/toolkit";

import todoReducer from "../features/todo/todoSlice";
import languageReducer from "../features/language/languageSlice";

export const store = configureStore({
  reducer: {
    todo: todoReducer,
    language: languageReducer,
  },
});