import { createSlice, createSelector } from "@reduxjs/toolkit";

const demoRecords = [
  {
    id: 1,
    name: "John Doe",
    email: "john@gmail.com",
    phone: "1234567890",
    position: "Developer",
  },
  {
    id: 2,
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    phone: "9876543210",
    position: "UI/UX Designer",
  },
  {
    id: 3,
    name: "Michael Smith",
    email: "michael.smith@example.com",
    phone: "9090909090",
    position: "Project Manager",
  },
  {
    id: 4,
    name: "Emily Johnson",
    email: "emily.johnson@example.com",
    phone: "8080808080",
    position: "Backend Engineer",
  },
];

// load records from local storage (safe)
const loadRecordFromLocalStorage = () => {
  try {
    const saved = localStorage.getItem("employeeRecords");
    if (!saved) return demoRecords;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : demoRecords;
  } catch (error) {
    console.error("error loading records", error);
    return demoRecords;
  }
};

const calculateNextId = (records) => {
  if (!records || records.length === 0) return 1;
  return Math.max(...records.map((r) => r.id)) + 1;
};

const initialItems = loadRecordFromLocalStorage();
const recordSlice = createSlice({
  name: "records",
  initialState: {
    items: initialItems,
    searchTerm: "",
    nextId: calculateNextId(initialItems),
  },
  reducers: {
    addRecords: (state, action) => {
      const newRecord = { id: state.nextId, ...action.payload };
      state.items.push(newRecord);
      localStorage.setItem("employeeRecords", JSON.stringify(state.items));
      state.nextId = calculateNextId(state.items);
    },
    updateRecords: (state, action) => {
      const { id, data } = action.payload;
      const index = state.items.findIndex((item) => item.id === id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...data };
        localStorage.setItem("employeeRecords", JSON.stringify(state.items));
      }
    },
    deleteRecords: (state, action) => {
      // action.payload expected to be id
      state.items = state.items.filter((r) => r.id !== action.payload);
      localStorage.setItem("employeeRecords", JSON.stringify(state.items));
      state.nextId = calculateNextId(state.items);
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    resetAllRecords: (state) => {
      state.items = demoRecords;
      state.nextId = calculateNextId(demoRecords);
      localStorage.setItem("employeeRecords", JSON.stringify(state.items));
    },
  },
});

export const {
  addRecords,
  updateRecords,
  deleteRecords,
  setSearchTerm,
  resetAllRecords,
} = recordSlice.actions;
export default recordSlice.reducer;

// Basic selectors that return safe defaults
export const selectAllRecords = (state) =>
  state.records && Array.isArray(state.records.items)
    ? state.records.items
    : [];
export const selectSearchTerm = (state) =>
  state.records && typeof state.records.searchTerm === "string"
    ? state.records.searchTerm
    : "";

// Memoized filtered selector — returns the same array instance when inputs unchanged
export const selectFilteredRecords = createSelector(
  [selectAllRecords, selectSearchTerm],
  (items, searchTerm) => {
    const term = (searchTerm || "").trim().toLowerCase();
    if (!term) return items; // return original array reference for stability
    return items.filter(
      (r) =>
        (r.name || "").toLowerCase().includes(term) ||
        (r.email || "").toLowerCase().includes(term) ||
        (r.position || "").toLowerCase().includes(term)
    );
  }
);
