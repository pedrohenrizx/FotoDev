export interface Photo {
  id: string;
  url: string;
  caption: string;
  authorId: string;
  createdAt: string; // ISO date
  likes: string[]; // array de IDs de usuários que curtiram
  comments: string[]; // array de IDs dos comentários
}