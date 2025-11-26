import { useState } from "react";
import Input from "./Input";
import FinancialContent from "./FinancialContent";
export default function Form() {
  const [cost, setCost] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [types, setTypes] = useState("");
  const [line, setLine] = useState([]);

  function handlerLine() {
    setLine([...line, { date, description, cost, types }]);
    setCost("");
    setDate("");
    setDescription("");
    setTypes("");
  }

  function handlerCost(event) {
    setCost(event.target.value);
  }

  function handlerDescription(event) {
    setDescription(event.target.value);
  }

  function handlerDate(event) {
    setDate(event.target.value);
  }

  function handlerTypes(event) {
    setTypes(event.target.value);
  }

  return (
    <section className="flex">
      <aside className="p-12 h-dvh bg-[#ddd9ca] w-1/4">
        <h2 className="text-2xl">Add a new Charge or Recipe</h2>
        <div className="flex flex-col mt-7">
          <Input
            value={cost}
            onChange={handlerCost}
            title="Value"
            types="number"
          />
          <Input
            value={description}
            onChange={handlerDescription}
            title="Description"
            types="text"
          />
          <Input
            value={date}
            onChange={handlerDate}
            title="Date"
            types="date"
          />
          <Input
            value={types}
            onChange={handlerTypes}
            title="Type"
            types="text"
          />
        </div>
        <button
          onClick={handlerLine}
          className="cursor-pointer mt-4 bg-[#55513d] w-1/3 p-2 rounded-md ease-in-out duration-500 hover:bg-[#333025] hover:text-white"
        >
          Add
        </button>
      </aside>
      <div className="p-12 w-2/3">
        <h3 className="text-2xl">Transactions</h3>
        <table className="table-auto">
          <thead>
            <tr className="bg-[#55513d] text-white">
              <th className="px-10 py-2 border-r-2 border-amber-50">Date</th>
              <th className="px-36 py-2 border-r-2">Description</th>
              <th className="px-10 py-2 border-r-2">Value</th>
              <th className="px-10 py-2">Type</th>
            </tr>
          </thead>
          <tbody>
            {line.map((item, index) => (
              <FinancialContent
                key={index}
                date={item.date}
                description={item.description}
                value={item.cost}
                types={item.types}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
