import { useState, useEffect } from 'react';
import { transactionAPI } from '../../services/api';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    filterTransactions();
  }, [searchTerm, filterType, transactions]);

  const fetchTransactions = async () => {
    try {
      const response = await transactionAPI.getTransactions();
      setTransactions(response.data);
      setFilteredTransactions(response.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTransactions = () => {
    let filtered = transactions;
    if (filterType !== 'all') filtered = filtered.filter(t => t.type === filterType);
    if (searchTerm) filtered = filtered.filter(t => t.description?.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredTransactions(filtered);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="mb-4">Transactions</h1>
      <div className="row g-2 mb-4">
        <div className="col-12 col-md-8">
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-12 col-md-4">
          <select className="form-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="credit">Credit</option>
            <option value="debit">Debit</option>
          </select>
        </div>
      </div>
      <div className="card shadow-sm">
        <div className="list-group list-group-flush">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map(transaction => (
              <div key={transaction.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="mb-1">{transaction.description || 'Transaction'}</h6>
                  <small className="text-muted">{new Date(transaction.transactionDate).toLocaleDateString()}</small>
                </div>
                <span className={`fw-bold ${transaction.type === 'credit' ? 'text-success' : 'text-danger'}`}>
                  {transaction.type === 'credit' ? '+' : '-'}${transaction.amount?.toFixed(2)}
                </span>
              </div>
            ))
          ) : (
            <div className="list-group-item text-muted text-center">No transactions found</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;
