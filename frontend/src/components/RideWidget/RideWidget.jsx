import React from 'react';
import './RideWidget.css';

function RideWidget() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const defaultSrc =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.5050350341343!2d77.39667431448244!3d23.24299998477106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c4bfd1a5a6b35%3A0x9d9d3e3b9c5a6d0f!2sBhopal%2C%20Madhya%20Pradesh%2C%20India!5e0!3m2!1sen!2sin!4v1700000000000";

  const keyedSrc = apiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=Bhopal,Madhya%20Pradesh,India`
    : defaultSrc;

  if (!apiKey) {
    // eslint-disable-next-line no-console
    console.warn('VITE_GOOGLE_MAPS_API_KEY not found. Using public embed without API key.');
  }

  return (
    <section className="ride-widget" id="ridewidget">
      <div className="ride-widget-container" id="ridewidget-container">
        <div className="ride-form">
          <h3>Get a ride</h3>
          <div className="field">
            <label>Pickup location</label>
            <input placeholder="Pickup location" />
          </div>
          <div className="field">
            <label>Dropoff location</label>
            <input placeholder="Dropoff location" />
          </div>
          <div className="field small">
            <label>Pickup now</label>
            <select>
              <option>Pickup now</option>
            </select>
          </div>
          <div className="field small">
            <label>For</label>
            <select>
              <option>For me</option>
            </select>
          </div>
          <button className="search-btn">Search</button>
        </div>

        <div className="ride-map">
          <iframe
            title="map"
            src={keyedSrc}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default RideWidget;
