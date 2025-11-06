import { useState, useEffect } from 'react';
import { loanAPI } from '../../services/api';

const Loans = () => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [loanData, setLoanData] = useState({ loanType: 'Home Loan', amount: '', interestRate: '', tenureMonths: '' });

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await loanAPI.getLoans();
      setLoans(response.data);
    } catch (error) {
      console.error('Error fetching loans:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyLoan = async () => {
    try {
      await loanAPI.applyLoan(loanData);
      setShowModal(false);
      fetchLoans();
      setLoanData({ loanType: 'Home Loan', amount: '', interestRate: '', tenureMonths: '' });
    } catch (error) {
      console.error('Error applying for loan:', error);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="mb-4">Loans</h1>
      <button className="btn btn-primary mb-4" onClick={() => setShowModal(true)}>Apply for New Loan</button>
      <div className="row g-3">
        {loans.length > 0 ? (
          loans.map(loan => (
            <div key={loan.id} className="col-12 col-md-6 col-lg-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{loan.loanType}</h5>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-muted">Original Amount:</span>
                      <strong>${loan.originalAmount?.toLocaleString()}</strong>
                    </div>
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-muted">Remaining:</span>
                      <strong>${loan.remainingAmount?.toLocaleString()}</strong>
                    </div>
                    <div className="d-flex justify-content-between py-2 border-bottom">
                      <span className="text-muted">Interest Rate:</span>
                      <strong>{loan.interestRate}%</strong>
                    </div>
                    <div className="d-flex justify-content-between py-2">
                      <span className="text-muted">Monthly EMI:</span>
                      <strong>${loan.monthlyEmi?.toFixed(2)}</strong>
                    </div>
                  </div>
                  <button className="btn btn-primary w-100">Make Payment</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-muted">No loans found. Apply for your first loan!</p>
        )}
      </div>

      {showModal && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}} onClick={() => setShowModal(false)}>
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Apply for Loan</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Loan Type</label>
                  <select className="form-select" value={loanData.loanType} onChange={(e) => setLoanData({...loanData, loanType: e.target.value})}>
                    <option>Home Loan</option>
                    <option>Car Loan</option>
                    <option>Personal Loan</option>
                    <option>Education Loan</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Amount</label>
                  <input type="number" className="form-control" value={loanData.amount} onChange={(e) => setLoanData({...loanData, amount: e.target.value})} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Interest Rate (%)</label>
                  <input type="number" step="0.1" className="form-control" value={loanData.interestRate} onChange={(e) => setLoanData({...loanData, interestRate: e.target.value})} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Tenure (Months)</label>
                  <input type="number" className="form-control" value={loanData.tenureMonths} onChange={(e) => setLoanData({...loanData, tenureMonths: e.target.value})} />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleApplyLoan}>Apply</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Loans;
