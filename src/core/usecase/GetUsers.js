export class GetUsers {
  constructor(repository) {
    this.repository = repository;
  }
  execute() {
    return this.repository.getAll();
  }
}


