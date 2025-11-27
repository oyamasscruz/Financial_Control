import { useState } from "react";
import Input from "./Input";
import FinancialContent from "./FinancialContent";
export default function Form({ onAddTransaction, transactions }) {
  const [formData, setFormData] = useState({
    date: "",
    description: "",
    cost: "",
    type: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onAddTransaction(formData);
    setFormData({
      date: "",
      description: "",
      cost: "",
      type: "",
    });
  }

  return (
    <section className="flex">
      <aside className="p-12 h-dvh bg-[#ddd9ca] w-1/4">
        <h2 className="text-2xl">Add a new Charge or Recipe</h2>
        <div className="flex flex-col mt-7">
          <Input
            value={formData.cost}
            onChange={handleChange}
            name="cost"
            title="Value"
            types="number"
          />
          <Input
            value={formData.description}
            onChange={handleChange}
            name="description"
            title="Description"
            types="text"
          />
          <Input
            value={formData.date}
            onChange={handleChange}
            name="date"
            title="Date"
            types="date"
          />
          <Input
            value={formData.type}
            onChange={handleChange}
            name="type"
            title="Type"
            types="text"
          />
        </div>
        <button
          onClick={handleSubmit}
          className="cursor-pointer mt-4 bg-[#55513d] w-1/3 p-2 rounded-md ease-in-out duration-500 hover:bg-[#333025] hover:text-white"
        >
          Add
        </button>
      </aside>
      <div className="p-12 w-2/3">
        <FinancialContent transactions={transactions} />
      </div>
    </section>
  );
}
