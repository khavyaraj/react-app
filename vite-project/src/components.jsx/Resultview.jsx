
import React from 'react';

function ResultsView({ data }) {
  return (
    <div>
      <h2>Extracted Data:</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default ResultsView;
