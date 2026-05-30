import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  // 6. UseState hooks to save data into listOfUser state
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  // 5. Use axios to Get data inside useEffect hooks
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // 4. Using jsonplaceholder API
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUser(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching the users:", error);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <div className="loader">Loading users...</div>;

  return (
    <div className="user-container">
      <h2>User Directory</h2>
      <ul className="user-grid">
        
        {listOfUser.map(user => (
          <li key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p><strong>Username:</strong> {user.username}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>City:</strong> {user.address.city}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;