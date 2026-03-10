import React, { useState } from "react";

interface LoginProps {
  onLogin?: (email: string, password: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Preencha todos os campos.");
      return;
    }
    if (onLogin) {
      onLogin(email, password);
    } else {
      // Mock: autenticação fictícia
      if (email === "demo@demo.com" && password === "123456") {
        localStorage.setItem("user", JSON.stringify({ email }));
        window.location.href = "/";
      } else {
        setError("Credenciais inválidas.");
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-lg p-8 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">
          Entrar
        </h2>
        {error && (
          <div className="mb-4 text-sm text-red-500 text-center">{error}</div>
        )}
        <div className="mb-4">
          <label className="block mb-1 text-gray-700">E-mail</label>
          <input
            type="email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoFocus
            required
          />
        </div>
        <div className="mb-6">
          <label className="block mb-1 text-gray-700">Senha</label>
          <input
            type="password"
            className="input input-bordered w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary w-full mb-2"
        >
          Entrar
        </button>
        <div className="text-center mt-2">
          <a href="/register" className="link text-blue-600">
            Criar nova conta
          </a>
        </div>
      </form>
    </div>
  );
};

export default Login;