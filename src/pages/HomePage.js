import React from 'react';
import JobUploadForm from '../components/JobUploadForm';
import ResumeUploadForm from '../components/ResumeUploadForm';
import MatchResults from '../components/MatchResults';

const HomePage = () => {
  return (
    <div>
      <h1>Welcome to Resume Compare</h1>
      <div>
        <JobUploadForm />
        <ResumeUploadForm />
      </div>
      <div>
        <MatchResults
          matchPercentage={85}
          details={['Skill Match: 90%', 'Experience Match: 80%']}
        />
      </div>
    </div>
  );
};

export default HomePage;