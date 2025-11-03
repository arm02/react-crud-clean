const API_URL = `${process.env.REACT_APP_API_URL}/users`;

export const userApi = {
  async getAll() {
    const res = await fetch(`${API_URL}?_limit=100&_page=1`);
    return res.json();
  },
  async createUser(user) {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    return res.json();
  },
  async updateUser(id, user) {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    return res.json();
  },
  async removeUser(id) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
  },
};
