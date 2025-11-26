export default function Input({ title, value, types, onChange }) {
  return (
    <>
      <label className="mt-4" htmlFor="">
        {title}
      </label>
      <input
        className="border-3 rounded-sm border-[#55513d] mt-1 outline-[#55513d]"
        type={types}
        required
        onChange={onChange}
        value={value}
      />
    </>
  );
}
