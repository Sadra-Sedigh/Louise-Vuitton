function Button({ children }) {
  return (
    <div>
      <button className="rounded-full w-full border border-black px-4 py-3 flex items-center justify-center gap-3  hover:shadow-[0_0_0_1px_black] cursor-pointer transition-shadow duration-300 ease-in-out  ">
        {children}
      </button>
    </div>
  );
}

export default Button;
