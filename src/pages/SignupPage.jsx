import React from 'react';
import { useNavigate } from 'react-router-dom';
import SignupCard from '../components/spectrumui/signupcard';

function SignupPage() {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    console.log('Back to home button clicked!');
    try {
      navigate('/');
    } catch (error) {
      console.error('Navigation error:', error);
      window.location.href = '/';
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #0a0a0f 0%, #1b1b29 40%, #4a3b74 75%, #e4d5aa 100%)',
      padding: '20px'
    }}>
      <div style={{ 
        position: 'fixed', 
        top: '20px', 
        left: '20px',
        zIndex: 9999
      }}>
        <button 
          onClick={handleBackToHome}
          style={{ 
            color: 'white', 
            fontSize: '18px',
            fontWeight: 'bold',
            padding: '15px 25px',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(15px)',
            borderRadius: '10px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            cursor: 'pointer',
            zIndex: 9999,
            position: 'relative',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
          }}
        >
          ← Back to Home
        </button>
      </div>
      
      <SignupCard />
    </div>
  );
}

export default SignupPage;
