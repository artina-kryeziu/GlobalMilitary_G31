import { Card, Button, Badge } from 'react-bootstrap';

function KartaUniformes({ uniforma, onHapDetajet }) {
  const vitiAktual = new Date().getFullYear();
  const vitet = vitiAktual - uniforma.viti;

  return (
    <Card className="karta-ushtarake h-100">
      <Card.Img
        variant="top"
        src={uniforma.imazhi}
        alt={uniforma.alt}
        style={{ height: '200px', objectFit: 'contain', backgroundColor: '#1a1d1a', padding: '8px' }}
      />
      <Card.Body className="d-flex flex-column">
        <Badge className="etiketa-ushtarake align-self-start mb-2">{uniforma.terreni}</Badge>
        <Card.Title style={{ color: '#c2b280' }}>{uniforma.shteti}</Card.Title>
        <Card.Text className="mb-1"><strong>Modeli:</strong> {uniforma.modeli}</Card.Text>
        <Card.Text className="mb-1"><strong>Pesha e veshjes:</strong> {uniforma.pesha.toFixed(2)} kg</Card.Text>
        <Card.Text className="mb-3"><strong>Në shërbim:</strong> {vitet} vite (nga {uniforma.viti})</Card.Text>
        
        <Button
          className="btn-detajet mt-auto"
          onClick={() => onHapDetajet(uniforma)}
        >
          Shiko Detajet
        </Button>
      </Card.Body>
    </Card>
  );
}

export default KartaUniformes;
