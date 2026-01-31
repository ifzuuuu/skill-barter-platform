import { Star } from 'lucide-react';
import '../styles/ProfileCard.css';

function ProfileCard({ name, skills, requiredSkills, rating, onRequest }) {
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          fill={i <= rating ? '#fbbf24' : 'none'}
          color={i <= rating ? '#fbbf24' : '#d1d5db'}
        />
      );
    }
    return stars;
  };

  return (
    <div className="profile-card">
      <div className="profile-header">
        <div className="profile-avatar">
          {name.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h3 className="profile-name">{name}</h3>
          <div className="profile-rating">
            {renderStars()}
            <span className="rating-text">{rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h4 className="section-title">Can Teach</h4>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <span key={index} className="skill-tag skill-teach">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="profile-section">
        <h4 className="section-title">Wants to Learn</h4>
        <div className="skills-container">
          {requiredSkills.map((skill, index) => (
            <span key={index} className="skill-tag skill-learn">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <button className="request-button" onClick={onRequest}>
        Send Request
      </button>
    </div>
  );
}

export default ProfileCard;
