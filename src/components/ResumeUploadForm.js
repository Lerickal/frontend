import React, { useState } from 'react';

const ResumeUploadForm = () => {
    const [resumeFile, setResumeFile] = useState(null);

    const handleFileChange = (e) => {
        setResumeFile(e.target.files[0]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Resume file uploaded:', resumeFile);
        // Add API call here
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>Upload Candidate Resume:</label>
            <input type="file" onChange={handleFileChange} />
            <button type="submit">Upload</button>
        </form>
    );
};

export default ResumeUploadForm;