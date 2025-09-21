import React, { useState } from "react";
import { ethers } from "ethers";

export default function CreateHunt({ contract }) {
  const [answers, setAnswers] = useState("");
  const [prize, setPrize] = useState("0.01");
  const [entryFee, setEntryFee] = useState("0");

  const handleCreate = async () => {
    if (!answers) return alert("Provide answers");

    const answerList = answers.split(",").map(a => a.trim());
    const answerHashes = answerList.map(a => ethers.keccak256(ethers.toUtf8Bytes(a)));
    try {
      const tx = await contract.createHunt(
        answerHashes,
        ethers.ZeroAddress,
        ethers.parseEther(prize),
        ethers.parseEther(entryFee),
        { value: ethers.parseEther(prize) }
      );
      await tx.wait();
      alert("Hunt created!");
    } catch (e) {
      console.error(e);
      alert("Failed to create hunt");
    }
  };

  return (
    <div>
      <h2>Create Hunt</h2>
      <input value={answers} onChange={e => setAnswers(e.target.value)} placeholder="red,blue,green" />
      <input value={prize} onChange={e => setPrize(e.target.value)} placeholder="Prize ETH" />
      <input value={entryFee} onChange={e => setEntryFee(e.target.value)} placeholder="Entry Fee ETH" />
      <button onClick={handleCreate}>Create</button>
      <hr />
    </div>
  );
}
