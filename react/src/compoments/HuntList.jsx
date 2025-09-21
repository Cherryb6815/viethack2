import React, { useEffect, useState } from "react";
import { ethers } from "ethers";

export default function HuntList({ contract, account }) {
  const [hunts, setHunts] = useState([]);

  const loadHunts = async () => {
    const count = Number((await contract.huntCount()).toString());
    const list = [];
    for (let i = 0; i < count; i++) {
      const h = await contract.getHunt(i);
      const winnerAddr = await contract.winner(i);
      list.push({
        id: i,
        prize: ethers.formatEther(h.prizeAmount),
        entryFee: ethers.formatEther(h.entryFee),
        active: h.active,
        organizer: h.organizer,
        winner: winnerAddr === ethers.ZeroAddress ? "-" : winnerAddr
      });
    }
    setHunts(list);
  };

  const joinHunt = async (id, entryFee) => {
    if (Number(entryFee) === 0) return alert("No entry fee");
    try {
      const tx = await contract.joinHunt(id, { value: ethers.parseEther(entryFee) });
      await tx.wait();
      alert("Joined!");
      loadHunts();
    } catch (e) {
      console.error(e);
      alert("Failed to join");
    }
  };

  useEffect(() => { if (contract) loadHunts(); }, [contract]);

  return (
    <div>
      <h2>Hunts</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th><th>Prize</th><th>Entry Fee</th><th>Active</th><th>Organizer</th><th>Winner</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {hunts.map(h => (
            <tr key={h.id}>
              <td>{h.id}</td>
              <td>{h.prize}</td>
              <td>{h.entryFee}</td>
              <td>{h.active ? "✅" : "❌"}</td>
              <td>{h.organizer}</td>
              <td>{h.winner}</td>
              <td><button onClick={() => joinHunt(h.id, h.entryFee)}>Join</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <hr />
    </div>
  );
}
