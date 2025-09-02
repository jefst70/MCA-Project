import { useEffect, useState } from 'react';
import axios from 'axios';

const ApproveUsers = () => {
  const [users, setUsers] = useState({ students: [], parents: [], teachers: [] });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/users');
      setUsers(res.data);
    } catch (err) {
      alert('❌ Failed to fetch users');
    }
  };

  const handleApproval = async (role, id, approved) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/users/${role}/${id}`, { approved });
      fetchUsers();
    } catch (err) {
      alert('❌ Failed to update approval status');
    }
  };

  const handleDelete = async (role, id) => {
    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${role}/${id}`);
      fetchUsers();
    } catch (err) {
      alert('❌ Failed to delete user');
    }
  };

  const renderTable = (role, data) => (
    <div className="mb-10">
      <h2 className="text-xl font-bold capitalize mb-3">{role} List</h2>
      <table className="w-full border table-auto text-center">
        <thead className="text-center">
          <tr className="bg-gray-100 text-left">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            {role === 'parent' && <th className="border p-2">Student Name</th>}
            <th className="border p-2">Approved</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((user) => (
            <tr key={user._id} className="text-center hover:bg-gray-50">
              <td className="border p-2">{user.name}</td>
              <td className="border p-2">{user.email}</td>
              {role === 'parent' && (
                <td className="border p-2">{user.child?.name || 'N/A'}</td>
              )}
              <td className="border p-2">{user.approved ? '✅ Yes' : '❌ No'}</td>
              <td className="border p-2 space-x-2">
                {!user.approved && (
                  <button
                    className="bg-green-500 text-white px-3 py-1 rounded"
                    onClick={() => handleApproval(role, user._id, true)}
                  >
                    Approve
                  </button>
                )}
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(role, user._id)}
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

  return (
    <div className="p-6 bg-white shadow rounded">
      <h1 className="text-3xl font-bold mb-8 text-center">User Approval & Management</h1>
      {renderTable('student', users.students)}
      {renderTable('parent', users.parents)}
      {renderTable('teacher', users.teachers)}
    </div>
  );
};

export default ApproveUsers;
