// ===== CONFIG =====
const CONTRACT_ADDRESS = "0x5B38Da6a701c568545dCfcB03FcB875f56beddC4"; // Replace with your deployed contract address
const ABI =  [
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "player",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "correct",
				"type": "bool"
			}
		],
		"name": "AnswerSubmitted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			}
		],
		"name": "HuntCancelled",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "organizer",
				"type": "address"
			}
		],
		"name": "HuntCreated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "winner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "prizeAmount",
				"type": "uint256"
			}
		],
		"name": "HuntWon",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "player",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "JoinedHunt",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			}
		],
		"name": "cancelHunt",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bytes32[]",
				"name": "answerHashes",
				"type": "bytes32[]"
			},
			{
				"internalType": "address",
				"name": "prizeToken",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "prizeAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "entryFee",
				"type": "uint256"
			}
		],
		"name": "createHunt",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "index",
				"type": "uint256"
			}
		],
		"name": "getAnswerHash",
		"outputs": [
			{
				"internalType": "bytes32",
				"name": "",
				"type": "bytes32"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			}
		],
		"name": "getHunt",
		"outputs": [
			{
				"internalType": "address",
				"name": "organizer",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "prizeToken",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "prizeAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "entryFee",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "active",
				"type": "bool"
			},
			{
				"internalType": "uint256",
				"name": "createdAt",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "numAnswers",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "huntCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "hunts",
		"outputs": [
			{
				"internalType": "address",
				"name": "organizer",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "prizeToken",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "prizeAmount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "entryFee",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "active",
				"type": "bool"
			},
			{
				"internalType": "uint256",
				"name": "createdAt",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			}
		],
		"name": "joinHunt",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "huntId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "answerIndex",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "plainAnswer",
				"type": "string"
			}
		],
		"name": "submitAnswer",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "winner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"stateMutability": "payable",
		"type": "receive"
	}
] ;
// ===================

let provider, signer, contract, account;

async function connectWallet() {
  if (!window.ethereum) return alert("Install MetaMask");
  provider = new ethers.BrowserProvider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = await provider.getSigner();
  account = await signer.getAddress();
  contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
  document.getElementById("account").innerText = `Connected: ${account}`;
  loadHunts();
}

async function createHunt() {
  const answersInput = document.getElementById("answers").value;
  const prizeInput = document.getElementById("prize").value;
  const entryFeeInput = document.getElementById("entryFee").value;

  if (!answersInput) return alert("Provide at least one answer");

  const answers = answersInput.split(",").map(a => a.trim()).filter(a => a.length > 0);
  const answerHashes = answers.map(a => ethers.keccak256(ethers.toUtf8Bytes(a)));

  const prizeWei = ethers.parseEther(prizeInput || "0");
  const entryFeeWei = ethers.parseEther(entryFeeInput || "0");

  try {
    const tx = await contract.createHunt(answerHashes, ethers.ZeroAddress, prizeWei, entryFeeWei, { value: prizeWei });
    await tx.wait();
    alert("Hunt Created!");
    loadHunts();
  } catch(e) {
    console.error(e);
    alert("Failed to create hunt.");
  }
}

async function loadHunts() {
  const tbody = document.querySelector("#huntsTable tbody");
  tbody.innerHTML = "";
  const count = Number((await contract.huntCount()).toString());
  for(let i=0;i<count;i++){
    const h = await contract.getHunt(i);
    const winnerAddr = await contract.winner(i);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i}</td>
      <td>${ethers.formatEther(h.prizeAmount)}</td>
      <td>${ethers.formatEther(h.entryFee)}</td>
      <td>${h.active ? "✅" : "❌"}</td>
      <td>${h.organizer}</td>
      <td>${winnerAddr === ethers.ZeroAddress ? "-" : winnerAddr}</td>
      <td><button onclick="joinHunt(${i})">Join</button></td>
    `;
    tbody.appendChild(tr);
  }
}

async function joinHunt(id) {
  const h = await contract.getHunt(id);
  if(Number(h.entryFee)===0) return alert("No entry fee for this hunt");
  try {
    const tx = await contract.joinHunt(id, { value: h.entryFee });
    await tx.wait();
    alert("Joined hunt!");
    loadHunts();
  } catch(e) {
    console.error(e);
    alert("Failed to join.");
  }
}

async function submitAnswer() {
  const huntId = document.getElementById("huntId").value;
  const answerText = document.getElementById("answerText").value;
  const answerIndex = Number(document.getElementById("answerIndex").value);
  if(!huntId || !answerText) return alert("Fill in all fields");
  try {
    const tx = await contract.submitAnswer(huntId, answerIndex, answerText);
    await tx.wait();
    alert("Answer submitted!");
    loadHunts();
  } catch(e) {
    console.error(e);
    alert("Submission failed.");
  }
}

// ===== Event Listeners =====
document.getElementById("connectWallet").addEventListener("click", connectWallet);
document.getElementById("createBtn").addEventListener("click", createHunt);
document.getElementById("submitBtn").addEventListener("click", submitAnswer);
