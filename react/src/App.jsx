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

    </>
  );
}

export default App;
