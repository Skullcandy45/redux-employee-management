import { Provider } from "react-redux";
import RecordTable from "./Component/RecordTable";
import { store } from "./Store/Store";

const App = () => {
  return (
    <Provider store={store}>
      <RecordTable></RecordTable>
    </Provider>
  );
};

export default App;
