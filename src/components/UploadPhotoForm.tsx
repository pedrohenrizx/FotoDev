import React, { useRef, useState } from "react";

interface UploadPhotoFormProps {
  onUpload?: (photoUrl: string, caption: string) => void;
}

const UploadPhotoForm: React.FC<UploadPhotoFormProps> = ({ onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [caption, setCaption] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null); // Novo estado de erro
  const [loading, setLoading] = useState(false); // Novo estado adicionado

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhotoUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); // Limpa erro anterior
    setSuccess(false); // Reseta sucesso

    if (!photoUrl || !caption) {
      setError("Por favor, selecione uma imagem e preencha a legenda."); // Nova validação
      return;
    }

    // Mock: salvar no localStorage
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const mockPhotos = JSON.parse(localStorage.getItem("photos") || "[]");
    const newPhoto = {
      id: Date.now().toString(),
      url: photoUrl,
      caption,
      authorName: user.name || user.email || "Desconhecido",
      likesCount: 0,
      commentsCount: 0,
    };
    mockPhotos.unshift(newPhoto);
    localStorage.setItem("photos", JSON.stringify(mockPhotos));
    setSuccess(true);
    setCaption("");
    setPhotoUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (onUpload) onUpload(newPhoto.url, caption);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-lg p-6 w-full max-w-md mx-auto flex flex-col gap-4 mb-8"
    >
      <h3 className="font-bold text-blue-600 text-lg mb-2">Compartilhe uma nova foto</h3>
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        className="file-input file-input-bordered w-full"
        onChange={handleFileChange}
        required
      />
      <input
        type="text"
        className="input input-bordered w-full"
        placeholder="Legenda"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-primary w-full">
        Publicar Foto
      </button>
      {/* Feedback de erro */}
      {error && (
        <div className="alert alert-error text-sm mb-2">
          {error}
        </div>
      )}
      {/* Feedback de sucesso */}
      {success && (
        <div className="alert alert-success text-sm mb-2">
          Foto publicada com sucesso!
        </div>
      )}
      {photoUrl && (
        <img
          src={photoUrl}
          alt="Pré-visualização"
          className="mt-2 rounded shadow max-h-40 mx-auto"
        />
      )}
    </form>
  );
};

export default UploadPhotoForm;