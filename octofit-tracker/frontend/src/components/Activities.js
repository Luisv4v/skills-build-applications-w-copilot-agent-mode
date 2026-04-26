import React, { useEffect, useState } from 'react';

const baseApiUrl = process.env.REACT_APP_CODESPACE_NAME
  ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api`
  : 'http://localhost:8000/api';

const endpoint = `${baseApiUrl}/activities/`;

function Activities() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Fetching Activities from', endpoint);
    fetch(endpoint)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Activities fetch failed: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Activities data', data);
        const results = Array.isArray(data) ? data : data?.results || [];
        setItems(results);
      })
      .catch((fetchError) => {
        console.error('Activities fetch error', fetchError);
        setError(fetchError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Activities</h2>
      {loading && <p>Loading activities...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && (
        <div>
          {items.length === 0 ? (
            <p>No activities found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id || item.pk || item.name || item.slug || JSON.stringify(item)}>
                      <td>{item.id || item.pk || '—'}</td>
                      <td>{item.name || item.title || 'Untitled'}</td>
                      <td>{item.description || item.details || 'No description'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Activities;
