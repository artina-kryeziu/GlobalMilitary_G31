import { Modal } from 'react-bootstrap';

function ModaliDetajeve({ uniforma, onMbyll }) {
  if (!uniforma) return null;

  return (
    <Modal show={true} onHide={onMbyll} centered contentClassName="modal-ushtarak">
      <Modal.Body className="p-4 position-relative">
        <button
          type="button"
          onClick={onMbyll}
          aria-label="Mbyll"
          style={{
            position: 'absolute',
            top: '10px',
            right: '15px',
            backgroundColor: 'transparent',
            border: 'none',
            color: '#f0f0f0',
            fontSize: '24px',
            cursor: 'pointer',
            lineHeight: 1,
          }}
        >
          &times;
        </button>

        <h5 className="fw-bold mb-2 pe-4" style={{ color: '#f0f0f0' }}>
          {uniforma.shteti} - {uniforma.modeli}
        </h5>
        <p className="mb-0" style={{ color: '#f0f0f0' }}>
          {uniforma.detajet}
        </p>
      </Modal.Body>
    </Modal>
  );
}

export default ModaliDetajeve;
