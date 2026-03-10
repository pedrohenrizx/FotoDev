import React, { useState } from "react";

interface LikeButtonProps {
  photoId: string;
  initialLiked: boolean;
  initialCount: number;
}

const LikeButton: React.FC<LikeButtonProps> = ({ photoId, initialLiked, initialCount }) => {
  const currentUser = JSON.parse(localStorage.getItem("user") || "null");
  const [liked, setLiked] = useState(() => {
    const photos = JSON.parse(localStorage.getItem("photos") || "[]");
    const photo = photos.find((p: any) => p.id === photoId);
    if (!photo || !currentUser) return false;
    return (photo.likes || []).includes(currentUser.email);
  });
  const [count, setCount] = useState(() => {
    const photos = JSON.parse(localStorage.getItem("photos") || "[]");
    const photo = photos.find((p: any) => p.id === photoId);
    return photo && photo.likes ? photo.likes.length : initialCount;
  });

  const handleLike = () => {
    if (!currentUser) return;
    const photos = JSON.parse(localStorage.getItem("photos") || "[]");
    const idx = photos.findIndex((p: any) => p.id === photoId);
    if (idx === -1) return;

    let likes: string[] = photos[idx].likes || [];
    if (liked) {
      likes = likes.filter((uid) => uid !== currentUser.email);
      setCount(count - 1);
    } else {
      likes.push(currentUser.email);
      setCount(count + 1);
    }
    photos[idx].likes = likes;
    localStorage.setItem("photos", JSON.stringify(photos));
    setLiked(!liked);
  };

  return (
    <button
      className={`btn btn-sm btn-ghost ${liked ? "text-red-500" : "text-gray-500"}`}
      onClick={handleLike}
      type="button"
    >
      ❤️ {count}
    </button>
  );
};

export default LikeButton;