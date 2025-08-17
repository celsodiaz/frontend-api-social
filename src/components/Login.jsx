import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API_BASE = "https://social-api-production-7300.up.railway.app/api";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/auth/login`, { email, password });
      setUser(res.data);
      setMessage(`Bienvenido ${res.data.username} ✅`);
      navigate("/posts");
    } catch (error) {
      setMessage("Error al iniciar sesión ❌");
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input type="email" placeholder="Correo" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 w-full mb-3 rounded" required />
        <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="border p-2 w-full mb-3 rounded" required />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full">Iniciar Sesión</button>
        <p className="mt-3 text-center">{message}</p>
        <p className="mt-2 text-center">
          ¿No tienes cuenta? <Link className="text-green-500" to="/register">Registrarse</Link>
        </p>
      </form>
    </div>
  );
}
