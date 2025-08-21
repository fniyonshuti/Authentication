import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      setError("Unauthorized. Please log in.");
      setLoading(false);
      return;
    }

    fetch("http://localhost:3000/api/users", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.users) {
          setUsers(data.users);
        } else {
          setError(data.message || "Something went wrong");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch users");
        setLoading(false);
      });
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate('/login');
    // window.location.reload();
  };

  if (loading) return <p className="text-center text-gray-500 mt-6">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <div className="bg-white shadow-lg rounded-2xl w-full max-w-4xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Users</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {error ? (
          <p className="text-red-500 font-medium">{error}</p>
        ) : (
          <table className="w-full border-collapse border border-gray-200">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="border border-gray-200 px-4 py-2">ID</th>
                <th className="border border-gray-200 px-4 py-2">First Name</th>
                <th className="border border-gray-200 px-4 py-2">Last Name</th>
                <th className="border border-gray-200 px-4 py-2">Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="border border-gray-200 px-4 py-2">{user.id}</td>
                  <td className="border border-gray-200 px-4 py-2">{user.firstName}</td>
                  <td className="border border-gray-200 px-4 py-2 ">{user.lastName}</td>
                  <td className="border border-gray-200 px-4 py-2 text-blue-600">
                    {user.email}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
