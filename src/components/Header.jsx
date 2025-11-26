export default function Header() {
  return (
    <header className="sticky top-0 z-50">
      <div className="flex p-12 items-center justify-between bg-[#55513d]/85 backdrop:blur-sm text-white">
        <h1 className="text-5xl">Personal Financial Control</h1>
        <menu className="flex gap-3">
          <button className="cursor-pointer p-2 rounded-md duration-500 ease-in-out hover:bg-[#eeece4] hover:text-black">
            Home
          </button>
          <button className="cursor-pointer p-2 rounded-md duration-500 ease-in-out hover:bg-[#eeece4] hover:text-black">
            Personal Finance
          </button>
          <button className="cursor-pointer p-2 rounded-md duration-500 ease-in-out hover:bg-[#eeece4] hover:text-black">
            Contact
          </button>
        </menu>
      </div>
    </header>
  );
}
