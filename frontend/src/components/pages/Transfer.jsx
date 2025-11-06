import { useState, useEffect } from 'react';
import { transactionAPI, accountAPI } from '../../services/api';

const Transfer = () => {
  const [accounts, setAccounts] = useState([]);
  const [formData, setFormData] = useState({ fromAccountId: '', toAccountNumber: '', amount: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await accountAPI.getAccounts();
      setAccounts(response.data);
    } catch (error) {
      console.error('Error fetching accounts:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await transactionAPI.transfer(formData);
      setMessage('Transfer successful!');
      setFormData({ fromAccountId: '', toAccountNumber: '', amount: '', description: '' });
      fetchAccounts();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Transfer failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row">
      <div className="col-12 col-lg-8">
        <h1 className="mb-4">Transfer Money</h1>
        <div className="card shadow-sm">
          <div className="card-body">
            {message && (
              <div className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-danger'}`}>
                {message}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">From Account</label>
                <select className="form-select" value={formData.fromAccountId} onChange={(e) => setFormData({...formData, fromAccountId: e.target.value})} required>
                  <option value="">Select account</option>
                  {accounts.map(account => (
                    <option key={account.id} value={account.id}>
                      {account.accountType} - ****{account.accountNumber.slice(-4)} (${account.balance?.toFixed(2)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">To Account Number</label>
                <input type="text" className="form-control" value={formData.toAccountNumber} onChange={(e) => setFormData({...formData, toAccountNumber: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Amount</label>
                <input type="number" step="0.01" className="form-control" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Description (Optional)</label>
                <textarea className="form-control" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} rows="3" />
              </div>
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? 'Processing...' : 'Transfer'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transfer;
