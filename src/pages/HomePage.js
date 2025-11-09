import React, { useState } from 'react';
import JobUploadForm from '../components/JobUploadForm';
import ResumeUploadForm from '../components/ResumeUploadForm';
import MatchResults from '../components/MatchResults';
import axios from 'axios';

const HomePage = () => {
  const [matchData, setMatchData] = useState(null);

  const handleCompare = async () => {
    try {
      const response = await axios.post('http://localhost:5000/compare');
      setMatchData(response.data); // Assuming backend returns matchPercentage and details
    } catch (error) {
      console.error('Error during comparison:', error);
    }
  };

  return (
    <div>
      <h1>Welcome to Resume Compare</h1>
      <div>
        <JobUploadForm />
        <ResumeUploadForm />
      </div>
      <div>
        <button onClick={handleCompare}>Compare</button>
      </div>
      {matchData && (
        <MatchResults
          matchPercentage={matchData.matchPercentage}
          details={matchData.details}
        />
      )}
    </div>
  );
};

export default HomePage;