// contexts/WalletContext.js
import React, { createContext, useState } from 'react';

export const walletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [walletData, setWalletData] = useState({
    address: '',
    publicKey: '',
    privateKey: '',
    saldo: 0,
    mnemonic: ''
  });

  return (
    <walletContext.Provider value={{ walletData, setWalletData }}>
      {children}
    </walletContext.Provider>
  );
};
