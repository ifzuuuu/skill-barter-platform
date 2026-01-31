import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ProfileCompletion.css';

function ProfileCompletion() {
  const [userSkills, setUserSkills] = useState('');
  const [requiredSkills, setRequiredSkills] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="profile-completion-container">
      <div className="profile-completion-card">
        <h1 className="profile-title">Complete Your Profile</h1>
        <p className="profile-subtitle">
          Tell us about your skills to find the perfect barter match
        </p>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-group">
            <label htmlFor="userSkills">Your Skills</label>
            <p className="input-hint">Skills you can teach others (comma separated)</p>
            <textarea
              id="userSkills"
              value={userSkills}
              onChange={(e) => setUserSkills(e.target.value)}
              placeholder="e.g., JavaScript, Guitar, Spanish, Photography"
              rows={4}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="requiredSkills">Skills You Want to Learn</label>
            <p className="input-hint">Skills you want to learn from others (comma separated)</p>
            <textarea
              id="requiredSkills"
              value={requiredSkills}
              onChange={(e) => setRequiredSkills(e.target.value)}
              placeholder="e.g., Python, Piano, French, Cooking"
              rows={4}
              required
            />
          </div>

          <button type="submit" className="profile-button">
            Complete Profile
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProfileCompletion;
