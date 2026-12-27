import { Component, computed, inject, input, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Task } from '../../models/task.model';
import { ProjectService } from '../../service/project.service';
import { TaskService } from '../../service/task.service';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-card.component.html',
})
export class TaskCardComponent {
  task = input.required<Task>();

  private projectService = inject(ProjectService);
  private taskService = inject(TaskService);

  isEditing = signal(false);
  errorMessage = signal<string | null>(null);
  titleControl = new FormControl('', Validators.required);

  projectName = computed(() => {
    const foundProject = this.projectService.projects().find((p) => p.id === this.task().projectId);
    return foundProject ? foundProject.name : 'Unknown project';
  });

  startEdit(): void {
    this.titleControl.setValue(this.task().title);
    this.isEditing.set(true);
  }

  cancelEdit(): void {
    this.errorMessage.set(null);
    this.isEditing.set(false);
  }

  saveEdit(): void {
    this.errorMessage.set(null);

    const updateTaskRequest = {
      title: this.titleControl.value!,
      projectId: this.task().projectId,
    };

    this.taskService.updateTask(this.task().id, updateTaskRequest).subscribe({
      next: () => this.isEditing.set(false),
      error: () => this.errorMessage.set('Could not save the task. Try again.'),
    });
  }

  deleteTask(): void {
    this.errorMessage.set(null);

    this.taskService.deleteTask(this.task().id).subscribe({
      error: () => this.errorMessage.set('Could not delete the task. Try again.'),
    });
  }
}
