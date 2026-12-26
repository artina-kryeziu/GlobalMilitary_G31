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

        <section id="tabela" className="mb-5">
          <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            <h2 className="h4 mb-0">Krahasimi Teknik i Materialeve</h2>
            <Button className="btn-filter" onClick={() => setShfaqTabelen(!shfaqTabelen)}>
              {shfaqTabelen ? 'Fshih Tabelën' : 'Shfaq Tabelën'}
            </Button>
          </div>

          <Collapse in={shfaqTabelen}>
            <div>
              <Table responsive className="tabela-ushtarake mb-0">
                <thead>
                  <tr>
                    <th style={{ backgroundColor: '#4b5320' }}>Shteti / Forca</th>
                    <th style={{ backgroundColor: '#4b5320' }}>Modeli i Kamuflazhit</th>
                    <th style={{ backgroundColor: '#4b5320' }}>Përbërja e Materialit</th>
                    <th style={{ backgroundColor: '#4b5320' }}>Rezistenca</th>
                    <th style={{ backgroundColor: '#4b5320' }}>Anti-IR</th>
                  </tr>
                </thead>
                <tbody>
                  {tabelaMaterialeve.map((r, i) => (
                    <tr key={i}>
                      <td>{r.shteti}</td>
                      <td>{r.modeli}</td>
                      <td>{r.perberja}</td>
                      <td>{r.rezistenca}</td>
                      <td>{r.antiIR}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Collapse>
        </section>

        <aside className="kutia-erret mb-5" style={{ borderLeft: '4px solid #c2b280' }}>
          <h3 className="h5" style={{ color: '#c2b280' }}>A e dini se?</h3>
          <p className="mb-0">Shumica e uniformave të NATO-s përdorin përzierjen <strong>NYCO Ripstop</strong> (50% Najlon, 50% Pambuk) për rezistencë të lartë pa penguar ajrosjen.</p>
        </aside>

          <FormaSugjerimeve />
      </Container>

       <ModaliDetajeve uniforma={uniformaZgjedhur} onMbyll={() => setUniformaZgjedhur(null)} />

      <footer className="text-center py-4 mt-auto" style={{ backgroundColor: '#1a1d1a', color: '#b0b5b0' }}>
        © 2026 Global Military Project - FIEK, Universiteti i Prishtinës.
      </footer>

    </>
  );
}

export default App;
