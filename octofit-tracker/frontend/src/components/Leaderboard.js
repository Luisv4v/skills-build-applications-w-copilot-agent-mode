import React, { useEffect, useState } from 'react';

const baseApiUrl = process.env.REACT_APP_CODESPACE_NAME
  ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api`
  : 'http://localhost:8000/api';

const endpoint = `${baseApiUrl}/leaderboard/`;

function Leaderboard() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Fetching Leaderboard from', endpoint);
    fetch(endpoint)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Leaderboard fetch failed: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Leaderboard data', data);
        const results = Array.isArray(data) ? data : data?.results || [];
        setEntries(results);
      })
      .catch((fetchError) => {
        console.error('Leaderboard fetch error', fetchError);
        setError(fetchError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Leaderboard</h2>
      {loading && <p>Loading leaderboard...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && (
        <div>
          {entries.length === 0 ? (
            <p>No leaderboard entries found.</p>
          ) : (
            <ol className="list-group list-group-numbered">
              {entries.map((entry, index) => (
                <li
                  key={entry.id || entry.pk || entry.username || index}
                  className="list-group-item d-flex justify-content-between align-items-start"
                >
                  <div>
                    <div className="fw-bold">{entry.username || entry.name || `Entry ${index + 1}`}</div>
                    <div>{entry.team || entry.title || 'Team not available'}</div>
                  </div>
                  <span className="badge bg-primary rounded-pill">
                    {entry.score || entry.points || 'N/A'}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}

export default Leaderboard;
