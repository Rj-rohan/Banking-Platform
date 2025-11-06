import { useState, useEffect } from 'react';
import { accountAPI } from '../../services/api';
import { Plus, Eye, Download } from 'lucide-react';

const Accounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [accountType, setAccountType] = useState('Checking');

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await accountAPI.getAccounts();
      setAccounts(response.data);
    } catch (error) {
      console.error('Error fetching accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAccount = async () => {
    try {
      await accountAPI.createAccount(accountType);
      setShowModal(false);
      fetchAccounts();
    } catch (error) {
      console.error('Error creating account:', error);
    }
  };

  const maskAccountNumber = (number) => {
    return '****' + number.slice(-4);
  };

  const getAccountIcon = (type) => {
    const icons = {
      'Checking': '💳',
      'Savings': '🏦',
      'Investment': '📈'
    };
    return icons[type] || '💰';
  };

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-1">My Accounts</h1>
          <p className="text-muted mb-0">Manage your bank accounts</p>
        </div>
        <button className="btn btn-primary d-flex align-items-center gap-2" onClick={() => setShowModal(true)}>
          <Plus size={20} />
          New Account
        </button>
      </div>

      <div className="row g-4">
        {accounts.length > 0 ? (
          accounts.map(account => (
            <div key={account.id} className="col-12 col-md-6 col-lg-4">
              <div className="account-card">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <div className="fs-2 mb-2">{getAccountIcon(account.accountType)}</div>
                    <h5 className="mb-1 fw-bold">{account.accountType} Account</h5>
                    <small className="opacity-75">Active</small>
                  </div>
                  <span className="badge bg-light text-dark">Primary</span>
                </div>
                <p className="account-number mb-3">{maskAccountNumber(account.accountNumber)}</p>
                <div className="mb-4">
                  <small className="opacity-75 d-block mb-1">Available Balance</small>
                  <p className="account-balance mb-0">${account.balance?.toFixed(2)}</p>
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-light flex-fill d-flex align-items-center justify-content-center gap-2">
                    <Eye size={16} />
                    Details
                  </button>
                  <button className="btn btn-light flex-fill d-flex align-items-center justify-content-center gap-2">
                    <Download size={16} />
                    Statement
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="card text-center py-5">
              <div className="card-body">
                <div className="fs-1 mb-3">🏦</div>
                <h5>No Accounts Yet</h5>
                <p className="text-muted mb-4">Create your first bank account to get started</p>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>Create Account</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}} onClick={() => setShowModal(false)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Create New Account</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="alert alert-info">
                  <small>Choose the type of account you want to create</small>
                </div>
                <label className="form-label fw-semibold">Account Type</label>
                <div className="d-grid gap-2">
                  {['Checking', 'Savings', 'Investment'].map(type => (
                    <div key={type} className={`card ${accountType === type ? 'border-primary' : ''}`} style={{cursor: 'pointer'}} onClick={() => setAccountType(type)}>
                      <div className="card-body d-flex align-items-center">
                        <input type="radio" className="form-check-input me-3" checked={accountType === type} onChange={() => setAccountType(type)} />
                        <div>
                          <h6 className="mb-1">{type} Account</h6>
                          <small className="text-muted">
                            {type === 'Checking' && 'For daily transactions'}
                            {type === 'Savings' && 'Earn interest on deposits'}
                            {type === 'Investment' && 'Long-term wealth building'}
                          </small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleCreateAccount}>Create Account</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Accounts;
