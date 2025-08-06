import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo">RealtyAI</div>
          <ul className="nav-links">
            <li><a href="#search">Search</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
          </ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <ConnectButton />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;