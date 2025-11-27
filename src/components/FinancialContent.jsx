export default function FinancialContent({ transactions }) {
  return (
    <>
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
          {transactions.map((transaction) => (
            <tr key={transaction.id} className="bg-[#ddd9ca] text-center">
              <td className="border-r-2">{transaction.date}</td>
              <td className="border-r-2">{transaction.description}</td>
              <td className="border-r-2">{transaction.cost}</td>
              <td>{transaction.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
