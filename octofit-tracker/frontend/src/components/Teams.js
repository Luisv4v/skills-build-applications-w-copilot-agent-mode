import React, { useEffect, useState } from 'react';

const baseApiUrl = process.env.REACT_APP_CODESPACE_NAME
  ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api`
  : 'http://localhost:8000/api';

const endpoint = `${baseApiUrl}/teams/`;

function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Fetching Teams from', endpoint);
    fetch(endpoint)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Teams fetch failed: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Teams data', data);
        const results = Array.isArray(data) ? data : data?.results || [];
        setTeams(results);
      })
      .catch((fetchError) => {
        console.error('Teams fetch error', fetchError);
        setError(fetchError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Teams</h2>
      {loading && <p>Loading teams...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && (
        <div>
          {teams.length === 0 ? (
            <p>No teams found.</p>
          ) : (
            <div className="row g-3">
              {teams.map((team) => (
                <div key={team.id || team.pk || team.name || JSON.stringify(team)} className="col-12 col-md-6">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">{team.name || team.title || 'Unnamed Team'}</h5>
                      <p className="card-text">{team.description || team.summary || 'No description available.'}</p>
                      <p className="mb-0">
                        <strong>Members:</strong> {team.member_count || team.members?.length || 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Teams;
