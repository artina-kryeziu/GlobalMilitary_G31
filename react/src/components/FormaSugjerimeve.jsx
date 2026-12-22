import { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';

function FormaSugjerimeve() {
  const [shteti, setShteti] = useState('');
  const [modeli, setModeli] = useState('');
  const [terreni, setTerreni] = useState('');
  const [pershkrimi, setPershkrimi] = useState('');
  const [mesazhi, setMesazhi] = useState(null);

  const dergo = (e) => {
    e.preventDefault();
    if (shteti.trim().length < 2 || modeli.trim().length < 2 || !terreni || pershkrimi.trim().length < 10) {
      setMesazhi({ lloji: 'danger', teksti: 'Gabim: Plotësoni të gjitha fushat saktë (përshkrimi min. 10 shkronja).' });
      return;
    }

    setMesazhi({ lloji: 'success', teksti: 'Faleminderit! Sugjerimi u dërgua me sukses.' });
    setShteti('');
    setModeli('');
    setTerreni('');
    setPershkrimi('');
    setTimeout(() => setMesazhi(null), 4000);
  };

  const stiliInput = { backgroundColor: '#1a1d1a', color: '#f0f0f0', borderColor: '#4b5320' };

  return (
    <section id="sugjero" className="mb-5">
      <h2 className="h4 fw-bold mb-1">Sugjero një Uniformë për Arkivën</h2>
      <p className="text-light mb-3">Të gjitha fushat e mëposhtme janë të detyrueshme për verifikim.</p>

      <Form onSubmit={dergo} className="kutia-erret">
        <Form.Group className="mb-3">
          <Form.Label style={{ color: '#c2b280' }}>Shteti:</Form.Label>
          <Form.Control type="text" value={shteti} onChange={(e) => setShteti(e.target.value)} style={stiliInput} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label style={{ color: '#c2b280' }}>Emri ose Modeli i Uniformës:</Form.Label>
          <Form.Control type="text" value={modeli} onChange={(e) => setModeli(e.target.value)} style={stiliInput} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label style={{ color: '#c2b280' }}>Lloji i Terrenit:</Form.Label>
          <Form.Select value={terreni} onChange={(e) => setTerreni(e.target.value)} style={stiliInput}>
            <option value="">Zgjidhni terrenin</option>
            <option value="Pyll">Pyll / Malor</option>
            <option value="Shkretëtirë">Shkretëtirë</option>
            <option value="Multicam">Multicam</option>
            <option value="Dimër">Dimër / Arktik</option>
            <option value="Urban">Urban / Taktik</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label style={{ color: '#c2b280' }}>Përshkrim i shkurtër:</Form.Label>
          <Form.Control as="textarea" rows={3} value={pershkrimi} onChange={(e) => setPershkrimi(e.target.value)} style={stiliInput} />
        </Form.Group>

        <Button type="submit" style={{ backgroundColor: '#4b5320', borderColor: '#4b5320' }}>
          Dërgo Sugjerimin
        </Button>

        {mesazhi && <Alert variant={mesazhi.lloji} className="mt-3 mb-0">{mesazhi.teksti}</Alert>}
      </Form>
    </section>
  );
}

export default FormaSugjerimeve;
