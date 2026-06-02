import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

function Input({ type = "text" }) {
  const [show, setShow] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="relative w-120">
      <input
        required
        type={isPassword ? (show ? "text" : "password") : type}
        className="border border-gray-500 rounded-sm w-full h-10 px-3 pr-10"
      />

      {isPassword && (
        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          className="absolute right-3 top-1/2 -translate-y-1/2"
        >
          {show ? <FaRegEyeSlash size="1rem" /> : <FaRegEye size="1rem" />}
        </button>
      )}
      
    </div>
  );
}

export default Input;
