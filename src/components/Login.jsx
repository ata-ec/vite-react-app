import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "./api";

export default function Login() {
  const navigate = useNavigate();
  // const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    //console.log({username, password});

    try {
        // const data = await loginUser(username, password);
        const data = await loginUser(email, password);
        localStorage.setItem("token", data.access_token);
        navigate("/");
    } catch (err) {
        setError(err.message);
    }   
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow w-80">
        <h1 className="text-xl font-bold mb-4 text-center">Library Manager</h1>
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          className="w-full border p-2 rounded mt-3"
          placeholder="email as a username"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="w-full border p-2 rounded mt-3"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-black text-white p-2 rounded mt-4">
          Sign In
        </button>
      </form>
    </div>
  );
}
