import { use, useEffect, useState } from "react";
import { CreateUser } from "../../core/usecase/CreateUser";
import { DeleteUser } from "../../core/usecase/DeleteUser";
import { GetUsers } from "../../core/usecase/GetUsers";
import { UpdateUser } from "../../core/usecase/UpdateUser";
import { UserRepositoryImpl } from "../../infrastructure/UserRepositoryImpl";
import { UserForm } from "../components/UserForm";
import "./UserPage.css";

const repo = new UserRepositoryImpl();
const getUsers = new GetUsers(repo);
const createUser = new CreateUser(repo);
const updateUser = new UpdateUser(repo);
const deleteUser = new DeleteUser(repo);

export const UserPage = () => {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    document.title = "User Management";
    loadUsers();
  }, []);

  async function loadUsers() {
    setUsers(await getUsers.execute());
  }

  async function handleCreate(user) {
    await createUser.execute(user);
    loadUsers();
  }

  async function handleUpdate(user) {
    await updateUser.execute(editing.id, user);
    setEditing(null);
    loadUsers();
  }

  async function handleDelete(id) {
    await deleteUser.execute(id);
    loadUsers();
  }
  return (
    <div style={{ padding: "2rem", fontFamily: "Inter, sans-serif" }}>
      <h2>User Management</h2>

      <UserForm
        onSubmit={editing ? handleUpdate : handleCreate}
        user={editing || undefined}
      />

      <table
        style={{
          width: "100%",
          marginTop: "1.5rem",
          borderCollapse: "collapse",
          background: "#fff",
        }}
      >
        <thead>
          <tr style={{ background: "#007bff", color: "white" }}>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={u.id} style={{ borderBottom: "1px solid #eee" }}>
              <td>{i + 1}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button onClick={() => setEditing(u)}>Edit</button>
                <button
                  onClick={() => handleDelete(u.id!)}
                  style={{ color: "red", marginLeft: "8px" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
