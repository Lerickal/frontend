import React, { useState } from 'react';
import axios from 'axios';

const JobUploadForm = () => {
  const [jobFile, setJobFile] = useState(null);

  const handleFileChange = (e) => {
    setJobFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('jobFile', jobFile);

    try {
      const response = await axios.post('http://localhost:5000/upload-job', formData);
      console.log(response.data.message);
    } catch (error) {
      console.error('Error uploading job file:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Upload Job Requirements:</label>
      <input type="file" onChange={handleFileChange} />
      <button type="submit">Upload</button>
    </form>
  );
};

export default JobUploadForm;