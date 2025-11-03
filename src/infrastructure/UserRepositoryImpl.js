import { userApi } from "../api/userApi";

export class UserRepositoryImpl {
  async getAll() {
    return await userApi.getAll();
  }
  async create(user) {
    return await userApi.createUser(user);
  }
  async update(id, user) {
    return await userApi.updateUser(id, user);
  }
  async remove(id) {
    return await userApi.removeUser(id);
  }
}
