import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    dateOfBirth: '',
    gender: '',
    aadharNumber: '',
    panNumber: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1) {
      if (!formData.fullName || !formData.email || !formData.password) {
        setError('Please fill all required fields');
        return;
      }
    }
    setError('');
    setStep(step + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.aadharNumber || !formData.panNumber) {
      setError('Please provide KYC documents');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await register(formData);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="mb-2">Create Account</h1>
        <p className="text-muted mb-4">Step {step} of 2 - {step === 1 ? 'Personal Details' : 'KYC Verification'}</p>
        
        <div className="progress mb-4" style={{height: '4px'}}>
          <div className="progress-bar" style={{width: `${(step/2)*100}%`, background: 'var(--primary-gradient)'}}></div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        {step === 1 ? (
          <form onSubmit={handleNext}>
            <div className="mb-3">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className="form-control"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email *</label>
              <input
                type="email"
                className="form-control"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password *</label>
              <input
                type="password"
                className="form-control"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                minLength={6}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                className="form-control"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 XXXXX XXXXX"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Date of Birth</label>
              <input
                type="date"
                className="form-control"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Gender</label>
              <select
                className="form-select"
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Next Step
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="alert alert-info">
              <strong>KYC Verification Required</strong>
              <p className="mb-0 small">Please provide your Aadhar and PAN details for account verification</p>
            </div>
            <div className="mb-3">
              <label className="form-label">Aadhar Number *</label>
              <input
                type="text"
                className="form-control"
                value={formData.aadharNumber}
                onChange={(e) => setFormData({ ...formData, aadharNumber: e.target.value })}
                placeholder="XXXX XXXX XXXX"
                maxLength="12"
                required
              />
              <small className="text-muted">12-digit Aadhar number</small>
            </div>
            <div className="mb-3">
              <label className="form-label">PAN Number *</label>
              <input
                type="text"
                className="form-control"
                value={formData.panNumber}
                onChange={(e) => setFormData({ ...formData, panNumber: e.target.value.toUpperCase() })}
                placeholder="ABCDE1234F"
                maxLength="10"
                required
              />
              <small className="text-muted">10-character PAN number</small>
            </div>
            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                className="form-control"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows="3"
                placeholder="Enter your complete address"
              />
            </div>
            <div className="d-flex gap-2">
              <button type="button" className="btn btn-outline-secondary flex-fill" onClick={() => setStep(1)}>
                Back
              </button>
              <button type="submit" className="btn btn-primary flex-fill" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </div>
          </form>
        )}

        <p className="text-center mt-4 mb-0">
          Already have an account? <Link to="/login" className="text-decoration-none fw-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
