import { createSlice } from "@reduxjs/toolkit";

const demoRecords = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "123-456-7890",
    position: "Developer",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "098-765-4321",
    position: "Designer",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    phone: "555-123-4567",
    position: "Manager",
  },
];

const loadRecordsFromStorage = () => {
  try {
    const savedRecords = localStorage.getItem("employeeRecords");
    return savedRecords ? JSON.parse(savedRecords) : demoRecords;
  } catch (error) {
    console.error("Error loading records", error);
    return demoRecords;
  }
};

const calculateNextId = (records) => {
  if (!records || records.length === 0) return 1;
  return Math.max(...records.map((r) => r.id)) + 1;
};

const recordsSlice = createSlice({
  name: "records",
  initialState: {
    items: loadRecordsFromStorage(),
    searchTerm: "",
    nextId: calculateNextId(loadRecordsFromStorage()),
  },
  reducers: {
    addRecord: (state, action) => {
      const newRecord = {
        id: state.nextId,
        ...action.payload,
      };
      state.items.push(newRecord);
      localStorage.setItem("employeeRecords", JSON.stringify(state.items));
      state.nextId = calculateNextId(state.items);
    },

    updateRecord: (state, action) => {
      const { id, data } = action.payload;
      const index = state.items.findIndex((r) => r.id === id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...data };
        localStorage.setItem("employeeRecords", JSON.stringify(state.items));
      }
    },

    deleteRecord: (state, action) => {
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
      localStorage.setItem("employeeRecords", JSON.stringify(demoRecords));
    },
  },
});

export const {
  addRecord,
  updateRecord,
  deleteRecord,
  setSearchTerm,
  resetAllRecords,
} = recordsSlice.actions;
// SELECTORS
export const selectAllRecords = (state) => state.records.items;
export const selectSearchTerm = (state) => state.records.searchTerm;

export const selectFilteredRecords = (state) => {
  const term = state.records.searchTerm.toLowerCase();

  // Filter the records based on the term
  return state.records.items.filter(
    (r) =>
      r.name.toLowerCase().includes(term) ||
      r.email.toLowerCase().includes(term) ||
      r.position.toLowerCase().includes(term)
  );
};
export default recordsSlice.reducer;
