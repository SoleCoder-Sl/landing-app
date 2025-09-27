import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import './components/spectrumui/card-styles.css';
import RotatingText from './components/RotatingText';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './components/molecule-ui/dialog';

function HomePage() {
  const [showMainDialog, setShowMainDialog] = useState(false);
  const navigate = useNavigate();
  
  const rotatingTexts = [
    "Marks",
    "Ideas", 
    "Books"
      ];

  const handleLoginClick = () => {
    navigate('/log-in');
  };

  const handleSignupClick = () => {
    navigate('/sign-up');
  };


  return (
    <div className="App">
      <div className="header-container">
        <div className="logo-container">
          <img 
            src="/logo.png" 
            alt="Logo" 
            className="logo-image"
          />
        </div>
        
        <div className="header-dialog-container">
          <Dialog open={showMainDialog} onOpenChange={setShowMainDialog}>
            <DialogTrigger asChild>
              <button className="header-dialog-trigger">
                Open Dialog
              </button>
            </DialogTrigger>
            <DialogContent className="custom-dialog-content sm:max-w-[480px]" showCloseButton={false}>
              <DialogHeader>
                <DialogTitle>Learn, innovate, and grow with Beyond Marks</DialogTitle>
                <DialogDescription>your gateway to mastering Artificial Intelligence</DialogDescription>
              </DialogHeader>

              <DialogFooter>
                <button 
                  className="dialog-login-btn" 
                  type="button"
                  onClick={handleLoginClick}
                >
                  Log In
                </button>
                <button 
                  className="dialog-get-started-btn" 
                  type="button"
                  onClick={handleSignupClick}
                >
                  Get Started
                </button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="text-container">
        <span className="static-text">Beyond </span>
        <div className="rotating-text-container">
          <RotatingText
            texts={rotatingTexts}
            rotationInterval={2000}
            mainClassName="rotating-text"
            elementLevelClassName="rotating-text-element"
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-120%", opacity: 0 }}
            animatePresenceMode="wait"
            animatePresenceInitial={false}
            staggerDuration={0.1}
            staggerFrom="first"
            splitBy="characters"
            onNext={undefined}
          />
        </div>
      </div>
      
      <div className="model-container">
        <img 
          src="/bg.png" 
          alt="Model" 
          className="model-image"
        />
      </div>

    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/log-in" element={<LoginPage />} />
        <Route path="/sign-up" element={<SignupPage />} />
      </Routes>
    </Router>
  );
}

export default App;
