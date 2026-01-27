import React from 'react';
import './index.css';

function Modal({ image, onClose }) {
  if (!image) return null;

  return (
    <div className="modal-mask" onClick={onClose}>
      <div className="modal-mask-bg"></div>
      <div className="modal-content">
        <img
          src={image.url}
          alt={image.name}
          className="modal-image"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="modal-caption">{image.name}</div>
      </div>
    </div>
  );
}

export default Modal;
