import React, { useState } from "react";
// No início do arquivo, importe o LikeButton:
import LikeButton from './LikeButton';

interface PhotoCardProps {
  photo: {
    id: string;
    url: string;
    caption: string;
    authorName: string;
    likesCount?: number;
    commentsCount?: number;
  };
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo }) => {
  const [likes, setLikes] = useState<number>(photo.likesCount ?? 0);
  const [comments, setComments] = useState<number>(photo.commentsCount ?? 0);
  // Novo estado para o modal:
  const [openModal, setOpenModal] = useState(false);

  const handleLike = () => {
    setLikes(prev => prev + 1);
  };

  const handleComment = () => {
    setComments(prev => prev + 1);
  };

  // No início do componente, obtenha o usuário logado:
  const currentUser = JSON.parse(localStorage.getItem("user") || "null");

  // Implemente uma função para deletar a foto:
  function handleDelete() {
    if (window.confirm("Tem certeza que deseja deletar esta foto?")) {
      const photos = JSON.parse(localStorage.getItem("photos") || "[]");
      const updated = photos.filter((p: any) => p.id !== photo.id);
      localStorage.setItem("photos", JSON.stringify(updated));
      window.location.reload();
    }
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden mb-6">
      {/* Imagem com cursor pointer para abrir modal */}
      <img
        src={photo.url}
        alt={photo.caption}
        className="w-full rounded cursor-pointer object-cover max-h-64"
        onClick={() => setOpenModal(true)}
      />
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          {/* Avatar do autor pode ser adicionado futuramente */}
          <span className="font-semibold text-blue-700">{photo.authorName}</span>
        </div>
        <p className="mb-4 text-gray-700">{photo.caption}</p>
        <div className="flex items-center gap-4">
          {/* Substituir botões de likes e comentários por componentes LikeButton */}
          <LikeButton count={likes} label="❤️" onClick={handleLike} />
          <LikeButton count={comments} label="💬" onClick={handleComment} />
        </div>
        {currentUser && (photo.authorName === (currentUser.name || currentUser.email)) && (
          <button
            className="btn btn-error btn-xs mt-2"
            onClick={handleDelete}
            type="button"
          >
            Deletar
          </button>
        )}
      </div>
      {/* Modal DaisyUI para ampliar a foto */}
      {openModal && (
        <dialog open className="modal modal-open">
          <form method="dialog" className="modal-box bg-base-100 p-0 max-w-2xl">
            <figure>
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-auto rounded"
              />
              <figcaption className="p-4">{photo.caption}</figcaption>
            </figure>
            <button
              className="btn btn-sm btn-circle absolute right-2 top-2"
              onClick={() => setOpenModal(false)}
              type="button"
              aria-label="Fechar"
            >
              ✕
            </button>
          </form>
          <form method="dialog" className="modal-backdrop">
            <button onClick={() => setOpenModal(false)}>fechar</button>
          </form>
        </dialog>
      )}
    </div>
  );
};

export default PhotoCard;