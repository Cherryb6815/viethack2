import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import Wallet from "./components/Wallet";
import CreateHunt from "./components/CreateHunt";
import HuntList from "./components/HuntList";
import SubmitAnswer from "./components/SubmitAnswer";

// Replace with your contract address and ABI
const CONTRACT_ADDRESS = "0xYourContractAddressHere";
const ABI = [ /* Paste your HuntChain ABI here */ ];

function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState(null);

  const connectWallet = async () => {
    if (!window.ethereum) return alert("Install MetaMask");
    const tempProvider = new ethers.BrowserProvider(window.ethereum);
    await tempProvider.send("eth_requestAccounts", []);
    const tempSigner = await tempProvider.getSigner();
    const tempAccount = await tempSigner.getAddress();
    const tempContract = new ethers.Contract(CONTRACT_ADDRESS, ABI, tempSigner);
    setProvider(tempProvider);
    setSigner(tempSigner);
    setAccount(tempAccount);
    setContract(tempContract);
  };

  return (
    <div className="container">
      <h1>HuntChain DApp</h1>
      <Wallet connectWallet={connectWallet} account={account} />
      {contract && (
        <>
          <CreateHunt contract={contract} />
          <HuntList contract={contract} account={account} />
          <SubmitAnswer contract={contract} />
        </>
      )}
    </div>
  );
}

export default App;
