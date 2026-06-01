import React, { Component } from 'react';
import './App.css';

class App extends Component {
  state = {
    person: {
      fullName: 'Alex Morgan',
      bio: 'A dedicated football player with a passion for teamwork, fast-paced attack, and inspiring the next generation.',
      imgSrc: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=800&q=80',
      profession: 'Forward'
    },
    shows: false,
    secondsSinceMount: 0
  };

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        secondsSinceMount: prevState.secondsSinceMount + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleProfile = () => {
    this.setState((prevState) => ({ shows: !prevState.shows }));
  };

  render() {
    const { person, shows, secondsSinceMount } = this.state;

    return (
      <div className="app-shell">
        <div className="profile-card">
          <h1>Class-Based Profile Card</h1>
          <button className="toggle-button" onClick={this.toggleProfile}>
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>
          <div className="timer">
            Mounted for: <strong>{secondsSinceMount}</strong> second{secondsSinceMount !== 1 && 's'}
          </div>
          {shows && (
            <div className="person-details">
              <img className="person-image" src={person.imgSrc} alt={person.fullName} />
              <div className="person-meta">
                <h2>{person.fullName}</h2>
                <p className="profession">{person.profession}</p>
                <p className="bio">{person.bio}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default App;
