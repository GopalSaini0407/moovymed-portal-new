import React, { useState } from "react";
import Model from "../components/model/Model";
import { title } from "framer-motion/client";

const Demo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const users = [
    { id: 1, name: "Aman", email: "aman@gmail.com" },
    { id: 2, name: "Neha", email: "neha@gmail.com" },
  ];

  // ✅ Edit button click
  const handleEdit = (user) => {
    setSelectedUser(user); // Pass the whole user or just user.id
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedUser?.id) {
      console.log("Updating user:", selectedUser.id);
      // 🔥 Call your update API here
      // updateUser(selectedUser.id, formData)
    } else {
      console.log("Creating new user");
      // createUser(formData)
    }

    setIsModalOpen(false);
  };

  return (
    <div>
      <h1 className="text-xl mb-4">User List</h1>

      <table className="w-full border">
        <thead>
          <tr>
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Email</th>
            <th className="border px-2 py-1">Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border px-2 py-1">{user.name}</td>
              <td className="border px-2 py-1">{user.email}</td>
              <td className="border px-2 py-1 text-center">
                <button
                  onClick={() => handleEdit(user)}
                  className="bg-yellow-400 px-3 py-1 rounded-md text-white"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Modal for Create / Update */}
      <Model
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedUser(null);
         
        }}
        title={selectedUser ? "Update User" : "Add New User"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Name"
            defaultValue={selectedUser?.name || ""}
            className="border border-gray-300 rounded-md px-3 py-2"
          />
          <input
            type="email"
            placeholder="Email"
            defaultValue={selectedUser?.email || ""}
            className="border border-gray-300 rounded-md px-3 py-2"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md"
          >
            {selectedUser ? "Update" : "Save"}
          </button>
        </form>
      </Model>
    </div>
  );
};

export default Demo;
