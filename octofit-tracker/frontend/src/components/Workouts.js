import React, { useEffect, useState } from 'react';

const baseApiUrl = process.env.REACT_APP_CODESPACE_NAME
  ? `https://${process.env.REACT_APP_CODESPACE_NAME}-8000.app.github.dev/api`
  : 'http://localhost:8000/api';

const endpoint = `${baseApiUrl}/workouts/`;

function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Fetching Workouts from', endpoint);
    fetch(endpoint)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Workouts fetch failed: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log('Workouts data', data);
        const results = Array.isArray(data) ? data : data?.results || [];
        setWorkouts(results);
      })
      .catch((fetchError) => {
        console.error('Workouts fetch error', fetchError);
        setError(fetchError.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Workouts</h2>
      {loading && <p>Loading workouts...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && (
        <div>
          {workouts.length === 0 ? (
            <p>No workouts found.</p>
          ) : (
            <div className="row g-3">
              {workouts.map((workout) => (
                <div key={workout.id || workout.pk || workout.name || JSON.stringify(workout)} className="col-12 col-md-6">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">{workout.name || workout.title || 'Workout'}</h5>
                      <p className="card-text">{workout.description || workout.summary || 'No description available.'}</p>
                      <p className="mb-0">
                        <strong>Duration:</strong> {workout.duration || workout.length || 'N/A'}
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

export default Workouts;
