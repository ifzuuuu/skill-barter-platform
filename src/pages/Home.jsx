import { useState } from 'react';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import ProfileCard from '../components/ProfileCard';
import { mockUsers, currentUser } from '../data/mockUsers';
import '../styles/Home.css';

function Home() {
  const [searchQuery, setSearchQuery] = useState('');

  const filterProfiles = () => {
    if (!searchQuery.trim()) {
      return mockUsers;
    }

    const query = searchQuery.toLowerCase().trim();

    return mockUsers.filter((user) => {
      const hasSkillMatch = user.skills.some((skill) =>
        skill.toLowerCase().includes(query)
      );

      const hasRequiredSkillMatch = user.requiredSkills.some((skill) =>
        currentUser.skills.some((currentSkill) =>
          currentSkill.toLowerCase().includes(skill.toLowerCase())
        )
      );

      return hasSkillMatch && hasRequiredSkillMatch;
    });
  };

  const filteredProfiles = filterProfiles();

  const handleRequest = (userName) => {
    alert(`Request sent to ${userName}!`);
  };

  return (
    <div className="home-page">
      <Navbar />

      <div className="home-container">
        <section className="team-section">
          <div className="team-placeholder">
            <p className="team-text">Our Team Section</p>
            <p className="team-subtext">(Image placeholder - to be added)</p>
          </div>
        </section>

        <section className="search-section">
          <h2 className="section-heading">Find Your Skill Barter Match</h2>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search for skills you want to learn..."
          />
        </section>

        <section className="profiles-section">
          <h2 className="section-heading">Available Profiles</h2>
          {filteredProfiles.length > 0 ? (
            <div className="profiles-grid">
              {filteredProfiles.map((user) => (
                <ProfileCard
                  key={user.id}
                  name={user.name}
                  skills={user.skills}
                  requiredSkills={user.requiredSkills}
                  rating={user.rating}
                  onRequest={() => handleRequest(user.name)}
                />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No matching profiles found.</p>
              <p className="no-results-hint">
                Try searching for different skills or clear the search to see all profiles.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Home;
