export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  followers: string[]; // array de IDs dos seguidores
  following: string[]; // array de IDs dos usuários que está seguindo
}