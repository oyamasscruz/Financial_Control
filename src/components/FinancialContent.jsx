export default function FinancialContent({ date, description, value, types }) {
  return (
    <tr className="bg-[#ddd9ca] text-center">
      <td className="border-r-2">{date}</td>
      <td className="border-r-2">{description}</td>
      <td className="border-r-2">{value}</td>
      <td>{types}</td>
    </tr>
  );
}
