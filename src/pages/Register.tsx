import React, { useState } from "react";

interface RegisterProps {
  onRegister?: (name: string, email: string, password: string) => void;
}

const Register: React.FC<RegisterProps> = ({ onRegister }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!name || !email || !password) {
      setError("Preencha todos os campos.");
      return;
    }

    // Mock de cadastro usando localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u: any) => u.email === email)) {
      setError("E-mail já cadastrado.");
      return;
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    setSuccess(true);

    if (onRegister) {
      onRegister(name, email, password);
    } else {
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-lg p-8 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">
          Criar Conta
        </h2>
        {error && (
          <div className="mb-4 text-sm text-red-500 text-center">{error}</div>
        )}
        {success && (
          <div className="mb-4 text-sm text-green-600 text-center">
            Cadastro realizado! Redirecionando...
          </div>
        )}
        <div className="mb-4">
          <label className="block mb-1 text-gray-700">Nome</label>
          <input
            type="text"
            className="input input-bordered w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoFocus
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 text-gray-700">E-mail</label>
          <input
            type="email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
        <button type="submit" className="btn btn-primary w-full mb-2">
          Cadastrar
        </button>
        <div className="text-center mt-2">
          <a href="/login" className="link text-blue-600">
            Já tenho conta
          </a>
        </div>
      </form>
    </div>
  );
};

export default Register;