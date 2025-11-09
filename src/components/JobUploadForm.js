import React, { useState } from 'react';

const JobUploadForm = () => {
    const [jobFile, setJobFile] = useState(null);

    const handleFileChange = (e) => {
        setJobFile(e.target.files[0]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Job file uploaded:', jobFile);
        // Add API call here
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