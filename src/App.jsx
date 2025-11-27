import { useState } from "react";
import "./App.css";
import Form from "./components/Form";
import Header from "./components/Header";
import Home from "./components/Home";

function App() {
  const [transactions, setTransactions] = useState([]);

  function handleTransactions(newTransactions) {
    setTransactions((prevTransactions) => {
      return [
        {
          ...newTransactions,
          id: Math.random().toString(),
        },
        ...prevTransactions,
      ];
    });
  }
  return (
    <>
      <Header />
      <Form onAddTransaction={handleTransactions} transactions={transactions} />
      <Home />
    </>
  );
}

export default App;
