export interface Task {
  id: number;
  title: string;
  projectId: number;
}

export interface CreateTaskRequest {
  title: string;
  projectId: number;
}
export interface UpdateTaskRequest {
  title: string;
  projectId: number;
}
