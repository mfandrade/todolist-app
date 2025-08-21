export class Task {
  public id?: number;
  public title: string;
  public description?: string;
  public completed: boolean;

  constructor(title: string, description?: string, completed: boolean = false) {
    this.title = title;
    this.description = description;
    this.completed = completed;
  }
}
