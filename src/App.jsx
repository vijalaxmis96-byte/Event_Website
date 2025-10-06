import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">

      {/*Header*/}
      <header className="header">
        <h1 className="title">Event Website</h1>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">Schedule Section</a>
          <a href="#Schedule">Schedule</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/*Home Section */}

      <section id="Home" className="Section">
      <p>Welcome to our event Website! We are excited to have you here. Explore our schedule and activities.</p>
      </section>

      {/*Event Details*/}
      <section id="Details" className="Section">
        <h2>Event</h2>
        <p>Date:8th October</p>
        <p>Purpose: Just an Event function</p>
      </section>

      {/* Schedule Section */}
      <section id="Time" className="Section">
        <h2>Time</h2>
        <p>Sunday = 10:00Am - Opening Ceremony</p>
        <p>Monday = 10:00Pm - Preparations</p>
        <p>Tuesday = 7:00Pm - Closed</p>
        <h2>Activity</h2>
        <ul>
          <li>Opening Ceremony</li>
          <li>Preparation</li>
          <li>Closed</li>
        </ul>
      </section>


      {/* Footer */}
      <footer id="Contact" className="footer">
        <h2>Contact</h2>
        <p>Email : Vijji@gmail.com </p>
        <p>Name: Vijju</p>
      </footer>
    </div>
  );
}

export default App;
