export interface ToDo {
  id?: number;
  title: string;
  explanation: string;
  dueDate: number;
  isDone: boolean;
  categoryID: number;
  category?: Category;
}

export interface Category {
  id: number;
  name: string;
  color: string;
}
