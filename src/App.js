import React, { useEffect, useState } from "react";
import "./App.css";
import { fetchOffers } from "./api";

function App() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    async function loadOffers() {
      const offersData = await fetchOffers();
      setOffers(offersData);
    }
    loadOffers();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Offers</h1>
      <div className="cards">
        {offers.map((offer) => (
          <div className="card" key={offer._id}>
            <img
              src={offer.bannerImgEn}
              alt={offer.titleEn}
              className="card-img"
            />
            <div className="card-content">
              <h2 className="card-title">{offer.titleEn}</h2>
              <p className="card-region">Region: {offer.vendor}</p>
              <p className="card-description">{offer.descriptionEn}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;