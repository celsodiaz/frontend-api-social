import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../css/Login.css";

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
      const token = res.data.token;

      const usersRes = await axios.get(`${API_BASE}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const currentUser = usersRes.data.find((u) => u.email === email);

      const userData = { ...currentUser, token };
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));

      setMessage(`Bienvenido ${userData.username} ✅`);
      navigate("/posts");
    } catch (error) {
      setMessage("Cuenta no existe ❌");
      console.error(error.response?.data || error.message);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-form">
        <h2 className="login-title">Iniciar Sesión</h2>

        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
          required
        />

        <button type="submit" className="login-button">Entrar</button>

        <p className="login-message">{message}</p>

        <p className="login-register">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="login-link">Regístrate</Link>
        </p>
      </form>
    </div>
  );
}
