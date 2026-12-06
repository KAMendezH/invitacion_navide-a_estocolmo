// TYPES
import type { detailTypes } from "../types/types";

const Details = ({ ceremonyTime, location, address }:detailTypes) => (
  <section className="details">
    <h2>Dónde & Cuándo</h2>
    <div className="details-grid">
      <div className="detail-item">
        <h3>Ceremonia</h3>
        <p>{ceremonyTime}</p>
      </div>
      <div className="detail-item">
        <h3>Lugar</h3>
        <p>{location}</p>
        <p className="address">{address}</p>
      </div>
    </div>
    <button className="btn-map">Ver mapa</button>
  </section>
);

export default Details;
