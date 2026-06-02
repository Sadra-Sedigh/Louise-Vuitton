import { useForm } from "../../context/FormContext";

export default function AccountHistory() {
  const { email, password } = useForm(); 

  // Function to decrypt the password
  const decryptPassword = (encryptedPassword) => {
    if (!encryptedPassword) return ""; 
    try {
      return atob(encryptedPassword);
    } catch (error) {
      console.error("Error decrypting password:", error);
      return "Decryption failed"; 
    }
  };

  const decryptedPassword = decryptPassword(password); 

  return (
    <div className="flex flex-col justify-center items-start m-15 p-5 bg-white shadow-lg">
      <h2>Account Information</h2> 
      <p>
        <span className="font-bold">Email:</span> {email}
      </p>
      <p>
        <span className="font-bold">Password:</span> {decryptedPassword || "No password stored."}
      </p>
    </div>
  );
}