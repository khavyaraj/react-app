import React, { useState } from 'react';
import axios from 'axios';
import ResultsView from './ResultsView';

function UploadForm() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [extractedData, setExtractedData] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('file', selectedFile);

    const response = await axios.post('http://127.0.0.1:5000/upload', formData);
    setExtractedData(response.data);
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload & Extract</button>

      {extractedData && <ResultsView data={extractedData} />}
    </div>
  );
}

export default UploadForm;
