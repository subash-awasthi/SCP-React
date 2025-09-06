import React from "react";
import scpData from "./scpData.json";

export default function App() {
  return (
    <div className="app">
      <header className="topbar">
        <h1 className="appTitle">SCP Foundation Archive</h1>
        <p className="appSubtitle">Vite + React</p>
      </header>

      <main className="grid">
        {scpData.map((scp) => (
          <article key={scp.id} className="card">
            <img src={scp.image} alt={scp.id} className="cardImg" />
            <div className="cardBody">
              <span className={`badge ${scp.objectClass.toLowerCase()}`}>
                {scp.objectClass}
              </span>
              <h2 className="cardTitle">{scp.id}</h2>
              <p className="cardText"><strong>Procedures:</strong> {scp.procedures}</p>
              <p className="cardText"><strong>Description:</strong> {scp.description}</p>
            </div>
          </article>
        ))}
      </main>

      <footer className="footer">
        © 2025 SCP Foundation (subash awasthi)
      </footer>
    </div>
  );
}


