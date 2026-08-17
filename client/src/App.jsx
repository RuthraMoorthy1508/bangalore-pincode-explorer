import React, { useState } from "react";
import "./App.css";

function App() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    if (!/^\d{6}$/.test(pincode)) {
      setError("Enter a valid 6-digit PIN code.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`/api/pincode/${pincode}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Search failed.");
      }

      setResult(data);
    } catch (err) {
      setError(err.message || "Unable to search right now.");
    } finally {
      setLoading(false);
    }
  }

  function clearSearch() {
    setPincode("");
    setResult(null);
    setError("");
  }

  return (
    <main className="page">
      <section className="hero">
        <span className="eyebrow">BENGALURU • PIN CODE DIRECTORY</span>
        <h1>Bangalore Pincode Explorer</h1>
        <p>
          Enter a Bangalore PIN code to discover the associated
          post-office and area names.
        </p>

        <form className="search-box" onSubmit={handleSubmit}>
          <label htmlFor="pincode">PIN code</label>
          <div className="search-row">
            <input
              id="pincode"
              value={pincode}
              onChange={(event) =>
                setPincode(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              placeholder="e.g. 560001"
              inputMode="numeric"
              maxLength={6}
              aria-describedby="pincode-help"
            />
            <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
          <small id="pincode-help">Use a 6-digit Bangalore PIN code.</small>
        </form>

        {error && (
          <div className="message error" role="alert">
            {error}
          </div>
        )}

        {result && (
          <section className="results" aria-live="polite">
            <div className="results-header">
              <div>
                <span className="result-label">PIN CODE</span>
                <h2>{result.pincode}</h2>
              </div>
              <button className="clear" onClick={clearSearch}>
                Clear
              </button>
            </div>

            <p className="result-count">
              {result.count} Bangalore area{result.count !== 1 ? "s" : ""} found
            </p>

            <div className="area-list">
              {result.areas.map((area) => (
                <article className="area-card" key={`${area.name}-${area.pincode}`}>
                  <div>
                    <h3>{area.name}</h3>
                    <p>
                      {area.district} · {area.division}
                    </p>
                  </div>
                  <span className="status">{area.deliveryStatus}</span>
                </article>
              ))}
            </div>
          </section>
        )}

        <footer>
          Data sourced through the India Post PIN Code API.
        </footer>
      </section>
    </main>
  );
}

export default App;
