import React, { useState, useEffect } from "react";

interface Comment {
  id: string;
  photoId: string;
  author: string;
  content: string;
  createdAt: string;
}

interface CommentSectionProps {
  photoId: string;
}

const CommentSection: React.FC<CommentSectionProps> = ({ photoId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");

  // No início do componente, obtenha o usuário logado:
  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    const allComments = JSON.parse(localStorage.getItem("comments") || "[]");
    setComments(allComments.filter((c: Comment) => c.photoId === photoId));
  }, [photoId]);

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newComment.trim()) return;

    const allComments = JSON.parse(localStorage.getItem("comments") || "[]");
    const comment: Comment = {
      id: Date.now().toString(),
      photoId,
      author: user.name || user.email,
      content: newComment.trim(),
      createdAt: new Date().toISOString(),
    };
    allComments.push(comment);
    localStorage.setItem("comments", JSON.stringify(allComments));
    setComments(allComments.filter((c: Comment) => c.photoId === photoId));
    setNewComment("");
  };

  // Função para deletar comentário:
  function handleDeleteComment(id: string) {
    const allComments = JSON.parse(localStorage.getItem("comments") || "[]");
    const updated = allComments.filter((c: Comment) => c.id !== id);
    localStorage.setItem("comments", JSON.stringify(updated));
    setComments(updated.filter((c: Comment) => c.photoId === photoId));
  }

  return (
    <div className="mt-4">
      <form onSubmit={handleAddComment} className="flex gap-2 mb-2">
        <input
          type="text"
          className="input input-bordered flex-1"
          placeholder="Adicionar um comentário..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary btn-sm">
          Comentar
        </button>
      </form>
      <div className="max-h-32 overflow-y-auto space-y-2">
        {comments.length === 0 ? (
          <div className="text-gray-400 text-sm">Nenhum comentário ainda.</div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="bg-gray-50 rounded p-2 text-sm">
              <span className="font-semibold text-blue-600">{comment.author}:</span>{" "}
              <span>{comment.content}</span>
              {user && comment.author === (user.name || user.email) && (
                <button
                  className="btn btn-xs btn-ghost text-red-500 ml-2"
                  onClick={() => handleDeleteComment(comment.id)}
                  type="button"
                  title="Deletar comentário"
                >
                  Deletar
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;