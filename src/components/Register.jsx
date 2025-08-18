import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../css/Register.css";

const API_BASE = "https://social-api-production-7300.up.railway.app/api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null); // success o error
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/users`, { username, email, password });
      setMessage("✅ Usuario creado correctamente, redirigiendo al login...");
      setStatus("success");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      setMessage("❌ Error al crear usuario");
      setStatus("error");
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleRegister} className="form">
        <h2 className="title">Registro</h2>

        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input"
          required
        />

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input"
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input"
          required
        />

        <button type="submit" className="button">Registrar</button>

        {message && (
          <div className={`message ${status === "success" ? "success" : "error"}`}>
            {message}
          </div>
        )}

        <p className="paragraph">
          ¿Ya tienes cuenta? <Link className="link" to="/login">Iniciar sesión</Link>
        </p>
      </form>
    </div>
  );
}
