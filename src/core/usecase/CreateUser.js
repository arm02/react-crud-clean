export class CreateUser {
  constructor(repository) {
    this.repository = repository;
  }
  execute(user) {
    return this.repository.create(user);
  }
}