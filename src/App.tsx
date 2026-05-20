import "./index.css";

import TransactionsTable from "./components/transactions/TransactionsTable";

export function App() {
  return (
    <div className="mx-auto text-center relative z-10 box-content">
      <TransactionsTable />
    </div>
  );
}

export default App;
