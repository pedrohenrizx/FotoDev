export type NotificationType = "like" | "comment" | "follow";

export interface Notification {
  id: string;
  type: NotificationType;
  recipientId: string; // Usuário que recebe a notificação
  senderId: string;    // Usuário que realizou a ação
  photoId?: string;    // Opcional: relacionado a curtidas/comentários em fotos
  commentId?: string;  // Opcional: relacionado a comentários
  createdAt: string;   // ISO date
  read: boolean;
}