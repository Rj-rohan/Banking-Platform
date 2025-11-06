import { useState, useEffect } from 'react';
import { cardAPI, accountAPI } from '../../services/api';

const Cards = () => {
  const [cards, setCards] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [cardData, setCardData] = useState({ accountId: '', cardType: 'Debit' });

  useEffect(() => {
    fetchCards();
    fetchAccounts();
  }, []);

  const fetchCards = async () => {
    try {
      const response = await cardAPI.getCards();
      setCards(response.data);
    } catch (error) {
      console.error('Error fetching cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAccounts = async () => {
    try {
      const response = await accountAPI.getAccounts();
      setAccounts(response.data);
    } catch (error) {
      console.error('Error fetching accounts:', error);
    }
  };

  const handleCreateCard = async () => {
    try {
      await cardAPI.createCard(cardData);
      setShowModal(false);
      fetchCards();
    } catch (error) {
      console.error('Error creating card:', error);
    }
  };

  const handleBlockCard = async (id) => {
    try {
      await cardAPI.blockCard(id);
      fetchCards();
    } catch (error) {
      console.error('Error blocking card:', error);
    }
  };

  const maskCardNumber = (number) => '****' + number.slice(-4).replace(/\s/g, '');

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="mb-4">My Cards</h1>
      <button className="btn btn-primary mb-4" onClick={() => setShowModal(true)}>Request New Card</button>
      <div className="row g-3">
        {cards.length > 0 ? (
          cards.map(card => (
            <div key={card.id} className="col-12 col-md-6 col-lg-4">
              <div className="card shadow-sm">
                <div className="card-visual">
                  <h5>{card.cardType} Card</h5>
                  <p className="card-number">{maskCardNumber(card.cardNumber)}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <span>Exp: {card.expiryDate}</span>
                    <span className="card-status">{card.status}</span>
                  </div>
                </div>
                <div className="card-body d-flex gap-2">
                  <button className="btn btn-sm btn-outline-danger flex-fill" onClick={() => handleBlockCard(card.id)} disabled={card.status === 'Blocked'}>Block</button>
                  <button className="btn btn-sm btn-primary flex-fill">Details</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">No cards found. Request your first card!</p>
        )}
      </div>

      {showModal && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}} onClick={() => setShowModal(false)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Request New Card</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Account</label>
                  <select className="form-select" value={cardData.accountId} onChange={(e) => setCardData({...cardData, accountId: e.target.value})}>
                    <option value="">Select account</option>
                    {accounts.map(account => (
                      <option key={account.id} value={account.id}>{account.accountType} - ****{account.accountNumber.slice(-4)}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Card Type</label>
                  <select className="form-select" value={cardData.cardType} onChange={(e) => setCardData({...cardData, cardType: e.target.value})}>
                    <option>Debit</option>
                    <option>Credit</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleCreateCard}>Request</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cards;
