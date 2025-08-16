import React, { useState } from 'react';
import './Home.css';
import AddCard from '../Shared-ui/AddCard';

const cards = [
  { id: 1, img: 'https://picsum.photos/200?random=1', price: '₹5000' },
  { id: 2, img: 'https://picsum.photos/200?random=2', price: '₹7000' },
  { id: 3, img: 'https://picsum.photos/200?random=3', price: '₹6000' },
  { id: 4, img: 'https://picsum.photos/200?random=4', price: '₹8000' },
  { id: 5, img: 'https://picsum.photos/200?random=5', price: '₹5500' },
  { id: 6, img: 'https://picsum.photos/200?random=6', price: '₹9000' },
  { id: 7, img: 'https://picsum.photos/200?random=7', price: '₹7500' },
  { id: 8, img: 'https://picsum.photos/200?random=8', price: '₹6500' },
];

const contactNumber = "+91-9494141408";

const Home: React.FC = () => {
  const [flippedId, setFlippedId] = useState<number | null>(null);

  const handleFlip = (id: number) => {
    setFlippedId(flippedId === id ? null : id);
  };

  return (
    <div className="home-container">
      <h2>Welcome to SSEVENTS</h2>
      <div className="card-grid">
        {cards.map(card => (
          <div className="event-card" key={card.id}>
            <img src={card.img} alt={`Event ${card.id}`} className="card-img" />
            <div className={`flip-container${flippedId === card.id ? ' flipped' : ''}`}>
              <div className="flipper">
                <button
                  className="price-btn front"
                  onClick={() => handleFlip(card.id)}
                >
                  {card.price}
                </button>
                <div
                  className="price-btn back"
                  onClick={() => handleFlip(card.id)}
                  style={{ cursor: 'pointer' }}
                >
                  Contact: {contactNumber}
                </div>
              </div>
            </div>
          </div>
        ))}
         <AddCard/>
      </div>
     
    </div>
  );
};

export default Home;