export class UpdateUser {
  constructor(repository) {
    this.repository = repository;
  }
  execute(id, user) {
    return this.repository.update(id, user);
  }
}