
import { useState } from 'react';

const RSVPForm = () => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Gracias ${name}, hemos recibido tu confirmación.`);
  };

  return (
    <section className="rsvp">
      <h2>Confirmar Asistencia</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Tu nombre completo" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          required 
        />
        <select required>
          <option value="">¿Asistirás?</option>
          <option value="yes">Sí, ahí estaré</option>
          <option value="no">Lo siento, no puedo</option>
        </select>
        <button type="submit">Enviar Confirmación</button>
      </form>
    </section>
  );
};

export default RSVPForm;
