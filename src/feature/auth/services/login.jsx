import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './styleLogin.css';
import { AuthLogin } from './login.services';

export const Login = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAccess = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // --- OPCIÓN 1: Login temporal sin API ---
    const fakeEmail = "estefa@gmail.com";
    const fakePassword = "123456";

    if (userName === fakeEmail && password === fakePassword) {
      const token = "fake-token-123"; // ahora token está definido
      localStorage.setItem("token", token); // Token temporal
      localStorage.setItem("role", "admin");
      console.log("Token detectado:", token);
      setLoading(false);
      navigate('/app/home');
      return;
    }

    // --- OPCIÓN 2: Login real con API ---
    try {
      const response = await AuthLogin(userName, password);
      console.log("Respuesta del servidor:", response);

      // Soporta distintas formas de respuesta (axios o helpers que devuelven data)
      const token = response?.data?.token ?? response?.token ?? response?.data?.accessToken ?? null;
      const role = response?.data?.user?.role ?? response?.user?.role ?? "admin";

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);
        navigate('/app/home');
      } else {
        const serverMessage = response?.data?.message ?? response?.message ?? "Credenciales incorrectas";
        setError(serverMessage);
      }
    } catch (err) {
      console.error("Error al conectar con la API:", err);
      const serverMsg = err?.response?.data?.message ?? err?.message ?? "Error en el servidor";
      setError(serverMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="containerLogin">
      <div className="login-image"></div>
      <div className="login-form">
        <h2 className="mb-4">Inicia sesión</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleAccess}>
          <div className="mb-2 w-100">
            <label htmlFor="inputEmail" className="form-label">Correo</label>
            <input
              type="text"
              className="form-control"
              id="inputEmail"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3 w-100">
            <label htmlFor="inputPassword" className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              id="inputPassword"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-acceder col-12 mt-5 w-100" disabled={loading}>
            {loading ? "Accediendo..." : "Acceder"}
          </button>
        </form>

        <button onClick={() => navigate('/')} className="btn btn-link mt-1">
          Inicio
        </button>
      </div>
    </div>
  );
};
