import { configureStore } from "@reduxjs/toolkit";
import RecordSlice from "./Recordslice";
export const store = configureStore({ reducer: { records: RecordSlice } });
