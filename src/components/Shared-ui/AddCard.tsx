import React from 'react';
import './AddCard.css';

const AddCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <div className="add-card" onClick={onClick}>
    <span className="add-plus">+</span>
  </div>
);

export default AddCard;