import { useState, useEffect } from 'react';
import { Wallet, TrendingUp, CreditCard, DollarSign } from 'lucide-react';
import { dashboardAPI } from '../../services/api';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await dashboardAPI.getDashboard();
      setData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>;
  if (!data) return <div className="alert alert-warning">No data available</div>;

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-1">Dashboard</h1>
          <p className="text-muted mb-0">Welcome back! Here's your financial overview</p>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="stat-card">
            <div className="d-flex align-items-center">
              <div className="stat-icon-wrapper me-3">
                <Wallet className="text-primary" size={28} />
              </div>
              <div className="flex-fill">
                <p className="text-muted mb-1 small fw-semibold">Total Balance</p>
                <h3 className="mb-0 fw-bold">${data.totalBalance?.toFixed(2) || '0.00'}</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="stat-card">
            <div className="d-flex align-items-center">
              <div className="stat-icon-wrapper me-3" style={{background: 'rgba(16, 185, 129, 0.1)'}}>
                <TrendingUp className="text-success" size={28} />
              </div>
              <div className="flex-fill">
                <p className="text-muted mb-1 small fw-semibold">Income</p>
                <h3 className="mb-0 fw-bold text-success">${data.income?.toFixed(2) || '0.00'}</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="stat-card">
            <div className="d-flex align-items-center">
              <div className="stat-icon-wrapper me-3" style={{background: 'rgba(239, 68, 68, 0.1)'}}>
                <CreditCard className="text-danger" size={28} />
              </div>
              <div className="flex-fill">
                <p className="text-muted mb-1 small fw-semibold">Expenses</p>
                <h3 className="mb-0 fw-bold text-danger">${data.expenses?.toFixed(2) || '0.00'}</h3>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-lg-3">
          <div className="stat-card">
            <div className="d-flex align-items-center">
              <div className="stat-icon-wrapper me-3" style={{background: 'rgba(139, 92, 246, 0.1)'}}>
                <DollarSign className="text-info" size={28} />
              </div>
              <div className="flex-fill">
                <p className="text-muted mb-1 small fw-semibold">Savings</p>
                <h3 className="mb-0 fw-bold text-info">${data.savings?.toFixed(2) || '0.00'}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="card-title mb-0 fw-bold">Recent Transactions</h5>
            <a href="/transactions" className="btn btn-sm btn-outline-primary">View All</a>
          </div>
          <div className="list-group list-group-flush">
            {data.recentTransactions?.length > 0 ? (
              data.recentTransactions.map((transaction) => (
                <div key={transaction.id} className="list-group-item d-flex justify-content-between align-items-center px-0">
                  <div className="d-flex align-items-center">
                    <div className={`rounded-circle p-2 me-3 ${transaction.type === 'credit' ? 'bg-success-subtle' : 'bg-danger-subtle'}`}>
                      {transaction.type === 'credit' ? '↓' : '↑'}
                    </div>
                    <div>
                      <h6 className="mb-1 fw-semibold">{transaction.description || 'Transaction'}</h6>
                      <small className="text-muted">{new Date(transaction.transactionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</small>
                    </div>
                  </div>
                  <span className={`fw-bold fs-5 ${transaction.type === 'credit' ? 'text-success' : 'text-danger'}`}>
                    {transaction.type === 'credit' ? '+' : '-'}${transaction.amount?.toFixed(2)}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-5 text-muted">
                <p className="mb-0">No recent transactions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
