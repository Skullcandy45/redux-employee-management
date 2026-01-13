import { createSlice } from "@reduxjs/toolkit";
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
// load records from local storage
const loadRecordFromLocalStorage = () => {
  try {
    const savedrecords = localStorage.getItem("employeeRecords");
    return savedrecords ? JSON.parse(savedrecords) : demoRecords;
  } catch (error) {
    console.error(`error loading records ${error}`);
  }
};
const calculateNextId = (records) => {
  if (!records || records.length === 0) return 1;
  return Math.max(...records.map((r) => r.id)) + 1;
};

const recordSlice = createSlice({
  name: "records",
  initialState: {
    items: loadRecordFromLocalStorage(),
    searchTerm: "",
    nextId: calculateNextId(loadRecordFromLocalStorage()),
  },
  reducers: {
    addRecords: (state, action) => {
      const newRecord = { id: state.nextId, ...action.payload };
      state.items.push(newRecord);
      localStorage.setItem("employeeRecords", JSON.stringify(state.items));
      state.nextId = calculateNextId(state.items);
    },
    // update record
    updateRecords: (state, action) => {
      const { id, data } = action.payload;

      const index = state.items.findIndex((item) => item.id === id);

      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...data };
        localStorage.setItem("employeeRecords", JSON.stringify(state.items));
      }
    },

    // delete record
    deleteRecords: (state, action) => {
      state.items = state.items.filter((r) => r.id !== action.payload);
      localStorage.setItem("employeeRecords", JSON.stringify(state.items));
      state.nextId = calculateNextId(state.items);
    },
    // search record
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
export const selectAllRecords = (state) => state.records.item;
export const selectSearchTerm = (state) => state.records.searchTerm;

export const selectFilteredRecords = (state) => {
  const term = state.records.searchTerm.toLowerCase();

  return state.records.items.filter(
    (r) =>
      r.name.toLowerCase().includes(term) ||
      r.email.toLowerCase().includes(term) ||
      r.position.toLowerCase().includes(term)
  );
};

export default recordSlice.reducer;
