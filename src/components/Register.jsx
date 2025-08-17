import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_BASE = "https://social-api-production-7300.up.railway.app/api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/users`, { username, email, password });
      setMessage("Usuario creado correctamente ✅");
    } catch (error) {
      setMessage("Error al crear usuario ❌");
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form onSubmit={handleRegister} className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Registro</h2>
        <input type="text" placeholder="Usuario" value={username} onChange={(e) => setUsername(e.target.value)} className="border p-2 w-full mb-3 rounded" required />
        <input type="email" placeholder="Correo" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 w-full mb-3 rounded" required />
        <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="border p-2 w-full mb-3 rounded" required />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 w-full">Registrar</button>
        <p className="mt-3 text-center">{message}</p>
        <p className="mt-2 text-center">
          ¿Ya tienes cuenta? <Link className="text-blue-500" to="/login">Iniciar sesión</Link>
        </p>
      </form>
    </div>
  );
}
