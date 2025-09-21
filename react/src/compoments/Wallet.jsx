import React from "react";

export default function Wallet({ connectWallet, account }) {
  return (
    <div>
      {!account ? (
        <button onClick={connectWallet}>Connect MetaMask</button>
      ) : (
        <p>Connected: {account}</p>
      )}
      <hr />
    </div>
  );
}
