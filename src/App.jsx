import React, { useState } from "react"
import "./App.css"
import logo from "./assets/jurni-logo-clear.png"

function App() {
  const [pickup, setPickup] = useState("")
  const [destination, setDestination] = useState("")
  const [silentRide, setSilentRide] = useState(false)
  const [summary, setSummary] = useState("")

  function handlePreview(e) {
    e.preventDefault()
    if (!pickup || !destination) {
      setSummary("Add a pickup and destination to preview your ride.")
      return
    }
    setSummary(
      `Ride from ${pickup} to ${destination} · Silent ride ${silentRide ? "on" : "off"}`
    )
  }

  return (
    <div className="app-root">
      <div className="phone-shell">
        <div className="status-bar">
          <span className="status-time">9:41</span>
          <div className="status-icons">
            <span className="status-dot" />
            <span className="status-bar-signal" />
            <span className="status-bar-battery" />
          </div>
        </div>

        <header className="top-nav">
          <div className="top-left">
            <img src={logo} alt="Jurni logo" className="logo-img" />
          </div>
          <div className="top-right">
            <button type="button" className="icon-button" aria-label="Notifications">
              🔔
            </button>
            <button type="button" className="icon-button" aria-label="Settings">
              ⚙️
            </button>
          </div>
        </header>

        <div className="map-container">
          <div className="map-layer" />
          <div className="map-tint" />
          <div className="map-label">Birmingham · Live map</div>
        </div>

        <main className="sheet">
          <section className="card where-card">
            <h1 className="card-title">Where are you going?</h1>
            <form className="form" onSubmit={handlePreview}>
              <label className="field">
                <span className="field-label">Pickup</span>
                <input
                  type="text"
                  placeholder="Current location"
                  value={pickup}
                  onChange={e => setPickup(e.target.value)}
                />
              </label>
              <label className="field">
                <span className="field-label">Destination</span>
                <input
                  type="text"
                  placeholder="Enter destination"
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                />
              </label>
              <button type="submit" className="primary-button">
                Preview ride
              </button>
            </form>
          </section>

          <section className="card silent-card">
            <div className="silent-row">
              <div>
                <div className="silent-title">Silent ride</div>
                <div className="silent-text">
                  Let your driver know you prefer a quiet trip.
                </div>
              </div>
              <button
                type="button"
                className={`toggle ${silentRide ? "toggle-on" : "toggle-off"}`}
                onClick={() => setSilentRide(v => !v)}
              >
                <span className="toggle-knob" />
              </button>
            </div>
            <div className="silent-helper">
              {silentRide
                ? "This trip is set to Silent. Your driver will keep conversation to a minimum."
                : "Tap the switch to set this trip to Silent."}
            </div>
          </section>

          <section className="card summary-card">
            <div className="summary-label">Ride preview</div>
            <div className="summary-text">
              {summary || "Your route and options will appear here after you preview the ride."}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default App
