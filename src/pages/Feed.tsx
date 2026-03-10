import React, { useState, useEffect } from "react";

const Feed: React.FC = () => {
  const [photos, setPhotos] = useState<string[]>([]);

  // Estados para paginação
  const [page, setPage] = useState(1);
  const photosPerPage = 5; // ou 10, se preferir
  const totalPhotos = photos.length;
  const totalPages = Math.ceil(totalPhotos / photosPerPage);
  const paginatedPhotos = photos.slice(
    (page - 1) * photosPerPage,
    page * photosPerPage
  );

  useEffect(() => {
    // No futuro, carregar as fotos do localStorage/mock API
    const storedPhotos = localStorage.getItem("photos");
    if (storedPhotos) {
      setPhotos(JSON.parse(storedPhotos));
    }
  }, []);

  // Nova função para adicionar uma foto ao feed
  const addPhoto = (photoUrl: string) => {
    setPhotos((prevPhotos) => {
      const updatedPhotos = [...prevPhotos, photoUrl];
      localStorage.setItem("photos", JSON.stringify(updatedPhotos));
      return updatedPhotos;
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-8">
      <h2 className="text-xl font-bold mb-4 text-blue-700">Feed de Fotos</h2>
      
      {/* Aqui serão listadas as fotos dos usuários seguidos */}
      
      {/* Verifica se não há fotos e exibe mensagem */}
      {photos.length === 0 && (
        <div className="text-center text-gray-500 my-16">
          <p className="text-lg mb-2">Nenhuma foto encontrada.</p>
          <p>
            Seja o primeiro a publicar uma foto!
          </p>
        </div>
      )}

      {/* Renderiza as fotos paginadas se houver fotos */}
      {photos.length > 0 && paginatedPhotos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}

      {/* Controles de navegação */}
      <div className="flex justify-center gap-2 mt-6">
        <button
          className="btn btn-sm"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Anterior
        </button>
        <span className="px-2 pt-2">
          Página {page} de {totalPages}
        </span>
        <button
          className="btn btn-sm"
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Próxima
        </button>
      </div>
    </div>
  );
};

export default Feed;