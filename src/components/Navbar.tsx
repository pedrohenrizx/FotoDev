import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [showModal, setShowModal] = useState(false);

  // Novo: avatar variável
  const avatar = user?.avatar || null;

  // Novo: estado para tema
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // Novo: função para alternar o tema
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  // Novo: aplicar o tema ao carregar
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Função de logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    // Se desejar, pode limpar outros itens sensíveis também
    setUser(null);
    navigate("/login");
  };

  return (
    <>
      <nav className="flex gap-4 items-center">
        {/* Modificação: removido o comentário e adicionado o link "Perfil" após "Feed" */}
        <Link to="/feed" className="btn btn-ghost">Feed</Link>
        <Link to="/profile" className="btn btn-ghost">Perfil</Link>
        {/* Futuramente: <Link to="/upload" className="btn btn-ghost">Nova Foto</Link> */}
        {/* Novo: botão de alternar tema */}
        <button
          className="btn btn-ghost btn-circle ml-2"
          onClick={toggleTheme}
          title="Alternar tema"
          type="button"
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
        {/* Novo: botão de logout */}
        <button onClick={handleLogout} className="btn btn-error btn-sm ml-2">
          Sair
        </button>
        {/* Novo: componente avatar */}
        <div className="ml-4 avatar">
          <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            {avatar ? (
              <img src={avatar} alt="Avatar" />
            ) : (
              <span className="text-2xl text-gray-400 flex items-center justify-center">👤</span>
            )}
          </div>
        </div>
      </nav>
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30">
          <div className="modal modal-open">
            <div className="modal-box">
              <h3 className="font-bold text-lg mb-2">Confirmar Logout</h3>
              <p className="mb-4">Tem certeza que deseja sair?</p>
              <div className="modal-action">
                <button className="btn btn-error" onClick={handleLogout}>Sim, sair</button>
                <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancelar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;