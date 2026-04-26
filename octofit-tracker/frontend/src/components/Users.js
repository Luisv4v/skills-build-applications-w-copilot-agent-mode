import React, { useEffect, useState } from 'react';

const baseApiUrl = process.env.REACT_APP_CODESPACE_NAME
  ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api`
  : 'http://localhost:8000/api';

const endpoint = `${baseApiUrl}/users/`;

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Fetching Users from', endpoint);
    fetch(endpoint)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Users fetch failed: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Users data', data);
        const results = Array.isArray(data) ? data : data?.results || [];
        setUsers(results);
      })
      .catch((fetchError) => {
        console.error('Users fetch error', fetchError);
        setError(fetchError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Users</h2>
      {loading && <p>Loading users...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && (
        <div>
          {users.length === 0 ? (
            <p>No users found.</p>
          ) : (
            <div className="list-group">
              {users.map((user) => (
                <div key={user.id || user.pk || user.username || JSON.stringify(user)} className="list-group-item">
                  <div className="d-flex justify-content-between align-items-center">
                    <strong>{user.username || user.name || 'User'}</strong>
                    <span>{user.email || user.email_address || 'No email'}</span>
                  </div>
                  <div>{user.bio || user.profile || ''}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Users;
