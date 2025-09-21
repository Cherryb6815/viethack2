import React, { useState } from "react";

export default function SubmitAnswer({ contract }) {
  const [huntId, setHuntId] = useState("");
  const [answer, setAnswer] = useState("");
  const [answerIndex, setAnswerIndex] = useState(0);

  const handleSubmit = async () => {
    if (!huntId || !answer) return alert("Fill all fields");
    try {
      const tx = await contract.submitAnswer(huntId, answerIndex, answer);
      await tx.wait();
      alert("Answer submitted!");
    } catch (e) {
      console.error(e);
      alert("Submission failed");
    }
  };

  return (
    <div>
      <h2>Submit Answer</h2>
      <input type="number" placeholder="Hunt ID" value={huntId} onChange={e => setHuntId(e.target.value)} />
      <input type="text" placeholder="Answer" value={answer} onChange={e => setAnswer(e.target.value)} />
      <input type="number" placeholder="Answer Index" value={answerIndex} onChange={e => setAnswerIndex(Number(e.target.value))} />
      <button onClick={handleSubmit}>Submit</button>
      <hr />
    </div>
  );
}
