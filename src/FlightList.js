import React, { useState } from 'react';
import './FlightList.css';

const FlightList = () => {
  const [sortBy, setSortBy] = useState('price');
  const [selectedFlight, setSelectedFlight] = useState(null);

  // Données mockées des vols
  const flights = [
    {
      id: 1,
      airline: "Royal Air Maroc",
      flightNumber: "AT501",
      departure: { city: "Casablanca", time: "08:00", date: "15 Jan 2024", airport: "CMN" },
      arrival: { city: "Agadir", time: "09:15", date: "15 Jan 2024", airport: "AGA" },
      duration: "1h 15m",
      price: 450,
      seats: 24
    },
    {
      id: 2,
      airline: "Air Arabia",
      flightNumber: "3O702",
      departure: { city: "Casablanca", time: "12:30", date: "15 Jan 2024", airport: "CMN" },
      arrival: { city: "Agadir", time: "13:45", date: "15 Jan 2024", airport: "AGA" },
      duration: "1h 15m",
      price: 380,
      seats: 18
    },
    {
      id: 3,
      airline: "Royal Air Maroc",
      flightNumber: "AT505",
      departure: { city: "Casablanca", time: "16:45", date: "15 Jan 2024", airport: "CMN" },
      arrival: { city: "Agadir", time: "18:00", date: "15 Jan 2024", airport: "AGA" },
      duration: "1h 15m",
      price: 520,
      seats: 32
    },
    {
      id: 4,
      airline: "Air Arabia",
      flightNumber: "3O710",
      departure: { city: "Casablanca", time: "20:15", date: "15 Jan 2024", airport: "CMN" },
      arrival: { city: "Agadir", time: "21:30", date: "15 Jan 2024", airport: "AGA" },
      duration: "1h 15m",
      price: 410,
      seats: 12
    }
  ];

  // Trier les vols
  const sortedFlights = [...flights].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price;
    if (sortBy === 'duration') return a.duration.localeCompare(b.duration);
    if (sortBy === 'departure') return a.departure.time.localeCompare(b.departure.time);
    return 0;
  });

  return (
    <div className="flight-list-page">
      {/* Header */}
      <header className="header">
        <nav className="navbar">
          <div className="logo">AeroSmart</div>
          <ul className="nav-links">
            <li><a href="/">Accueil</a></li>
            <li><a href="#vols" className="active">Vols</a></li>
            <li><a href="#offres">Offres</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <div className="flight-list-container">
        {/* En-tête de recherche */}
        <div className="search-header">
          <div className="search-info">
            <h1>Vols de Casablanca à Agadir</h1>
            <p>Lun. 15 Jan 2024 • 1 Adulte • Économique</p>
          </div>
          <div className="sort-options">
            <label>Trier par:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="price">Prix (Croissant)</option>
              <option value="departure">Heure de départ</option>
              <option value="duration">Durée</option>
            </select>
          </div>
        </div>

        {/* Liste des vols */}
        <div className="flights-container">
          {sortedFlights.map(flight => (
            <div key={flight.id} className="flight-card">
              <div className="flight-header">
                <div className="airline-info">
                  <span className="airline-logo">{flight.airline.substring(0, 2)}</span>
                  <div>
                    <div className="airline-name">{flight.airline}</div>
                    <div className="flight-number">{flight.flightNumber}</div>
                  </div>
                </div>
                <div className="flight-price">
                  <div className="price">{flight.price} MAD</div>
                  <div className="seats">{flight.seats} places restantes</div>
                </div>
              </div>

              <div className="flight-details">
                <div className="route">
                  <div className="departure">
                    <div className="time">{flight.departure.time}</div>
                    <div className="city">{flight.departure.city}</div>
                    <div className="airport">{flight.departure.airport}</div>
                  </div>
                  
                  <div className="journey">
                    <div className="duration">{flight.duration}</div>
                    <div className="line">
                      <div className="dot start"></div>
                      <div className="line-between"></div>
                      <div className="dot end"></div>
                    </div>
                    <div className="type">Direct</div>
                  </div>

                  <div className="arrival">
                    <div className="time">{flight.arrival.time}</div>
                    <div className="city">{flight.arrival.city}</div>
                    <div className="airport">{flight.arrival.airport}</div>
                  </div>
                </div>
              </div>

              <div className="flight-actions">
                <button 
                  className="select-flight-btn"
                  onClick={() => setSelectedFlight(flight)}
                >
                  Sélectionner
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar pour les filtres (optionnel) */}
        <div className="filters-sidebar">
          <div className="filter-group">
            <h3>Compagnies aériennes</h3>
            <label className="filter-option">
              <input type="checkbox" defaultChecked />
              Royal Air Maroc
            </label>
            <label className="filter-option">
              <input type="checkbox" defaultChecked />
              Air Arabia
            </label>
          </div>

          <div className="filter-group">
            <h3>Heure de départ</h3>
            <label className="filter-option">
              <input type="checkbox" />
              Matin (06:00 - 12:00)
            </label>
            <label className="filter-option">
              <input type="checkbox" />
              Après-midi (12:00 - 18:00)
            </label>
            <label className="filter-option">
              <input type="checkbox" />
              Soir (18:00 - 24:00)
            </label>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 AeroSmart. Tous droits réservés.</p>
      </footer>
    </div>
  );
};

export default FlightList;