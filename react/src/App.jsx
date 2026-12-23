import { useState } from 'react';
import { Container, Navbar, Nav, Row, Col, Form, Button, Table, Collapse } from 'react-bootstrap';
import { uniformat, tabelaMaterialeve } from './data/uniformat';
import KartaUniformes from './components/KartaUniformes';
import ModaliDetajeve from './components/ModaliDetajeve';
import FormaSugjerimeve from './components/FormaSugjerimeve';
import './App.css';

function App() {
  const [kerkimi, setKerkimi] = useState('');
  const [terreniZgjedhur, setTerreniZgjedhur] = useState('all');
  const [uniformaZgjedhur, setUniformaZgjedhur] = useState(null);
  const [shfaqTabelen, setShfaqTabelen] = useState(true);

  const uniformatFiltruara = uniformat.filter((u) => {
    const saktTerreni = terreniZgjedhur === 'all' || u.terreni === terreniZgjedhur;
    const fjala = kerkimi.trim().toLowerCase();
    const saktFjala = u.shteti.toLowerCase().includes(fjala) || u.modeli.toLowerCase().includes(fjala);
    return saktTerreni && saktFjala;
  });

  const peshaTotale = uniformatFiltruara.reduce((shuma, item) => shuma + item.pesha, 0);
  const mesatarja = uniformatFiltruara.length > 0 ? (peshaTotale / uniformatFiltruara.length).toFixed(2) : '0.00';

  const butonatTerrenit = [
    { vlera: 'all', emri: 'Të gjitha' },
    { vlera: 'Pyll', emri: 'Pyll / Malor' },
    { vlera: 'Shkretëtirë', emri: 'Shkretëtirë' },
    { vlera: 'Multicam', emri: 'Multicam' },
    { vlera: 'Dimër', emri: 'Dimër / Arktik' },
    { vlera: 'Urban', emri: 'Urban / Taktik' },
  ];

  return (
    <>
      <Navbar variant="dark" expand="lg" className="header-ushtarak py-3">
        <Container>
          <Navbar.Brand href="#ballina" style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '2px' }}>
            GLOBAL <span style={{ color: '#c2b280' }}>MILITARY</span>
          </Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end">
            <Nav>
              <Nav.Link href="#ballina">Ballina</Nav.Link>
              <Nav.Link href="#uniformat">Uniformat</Nav.Link>
              <Nav.Link href="#tabela">Krahasimi</Nav.Link>
              <Nav.Link href="#sugjero">Sugjero</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="my-4">
        <section id="ballina" className="hyrja-ushtarake text-center mb-5">
          <h1>Evolucioni i Uniformave Ushtarake</h1>
          <p className="mb-3">Eksploroni teknologjinë e kamuflazhit, materialet mbrojtëse dhe standardet e ushtrive më moderne në botë.</p>
          <img
            src="/images/military.webp"
            alt="Lloje të ndryshme të kamuflazhit ushtarak"
            className="img-fluid rounded"
            style={{ maxWidth: '850px', border: '2px solid #4b5320' }}
          />
        </section>

        <section id="uniformat" className="mb-5">
          <div className="kutia-erret mb-3">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <Form.Label htmlFor="kerkimi" className="mb-0 text-light">
                  Kërko sipas shtetit ose modelit:
                </Form.Label>
                <Form.Control
                  id="kerkimi"
                  type="text"
                  placeholder="p.sh. Kosovë, MultiCam..."
                  value={kerkimi}
                  onChange={(e) => setKerkimi(e.target.value)}
                  style={{ backgroundColor: '#1a1d1a', color: '#f0f0f0', borderColor: '#4b5320', width: '240px' }}
                />
              </div>

              <div className="d-flex flex-wrap gap-2">
                {butonatTerrenit.map((b) => (
                  <Button
                    key={b.vlera}
                    className={`btn-filter ${terreniZgjedhur === b.vlera ? 'aktive' : ''}`}
                    onClick={() => setTerreniZgjedhur(b.vlera)}
                  >
                    {b.emri}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <p style={{ color: '#c2b280', fontWeight: 700 }}>
            Modele të shfaqura: {uniformatFiltruara.length} | Pesha mesatare e veshjes: {mesatarja} kg
          </p>

          {uniformatFiltruara.length === 0 ? (
            <p className="text-center my-4">Nuk u gjet asnjë uniformë.</p>
          ) : (
            <Row className="g-4">
              {uniformatFiltruara.map((u) => (
                <Col key={u.id} md={6} lg={4}>
                  <KartaUniformes uniforma={u} onHapDetajet={(item) => setUniformaZgjedhur(item)} />
                </Col>
              ))}
            </Row>
          )}
        </section>

          <FormaSugjerimeve />
      </Container>
    </>
  );
}

export default App;
