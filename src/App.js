import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MatchResults from './components/MatchResults';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/results"
              element={
                <MatchResults
                  matchPercentage={85}
                  details={['Skill Match: 90%', 'Experience Match: 80%']}
                />
              }
            />
          </Routes>
        </header>
      </div>
    </Router>
  );
}

export default App;
