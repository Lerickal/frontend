import React from 'react';

const MatchResults = ({ matchPercentage, details }) => {
    return (
        <div>
            <h2>Match Results</h2>
            <p>Match Percentage: {matchPercentage}%</p>
            <h3>Details:</h3>
            <ul>
                {details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                ))}
            </ul>
        </div>
    );
};

export default MatchResults;