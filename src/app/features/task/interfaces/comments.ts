export interface Comment {
  author: string;
  message: string;
  date: string;
}

export type CommentsStorage = {
  [taskId: number]: Comment[];
};