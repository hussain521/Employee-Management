import React from "react";
import RecordTable from "./components/RecordTable";
import { store } from "./store/store";
import { Provider } from "react-redux";
import  { Toaster } from "react-hot-toast";

function App() {
  return (
    <Provider store={store}>
      <Toaster position="top-right" reverseOrder={false} />
      <RecordTable />
    </Provider>
  );
}

export default App;
