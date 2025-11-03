export class DeleteUser {
  constructor(repository) {
    this.repository = repository;
  }
  execute(id) {
    return this.repository.remove(id);
  }
}
