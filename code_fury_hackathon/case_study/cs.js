const scenarios = {
  students: [
    {
      text: "A message says: 'Claim free gaming coins now.' What should you do?",
      options: ["Click immediately", "Ignore/Delete", "Share with friend", "Reply to check"],
      correct: 1,
      feedback: [
        "❌ Wrong! Clicking unknown links can be risky.",
        "✅ Correct! Ignore or delete suspicious messages.",
        "❌ Wrong! Sharing spreads potential risk.",
        "❌ Wrong! Replying confirms your account is active."
      ]
    }
  ],
  professionals: [
    {
      text: "Email claims your salary account is locked. Action?",
      options: ["Click link immediately", "Verify with HR", "Forward to colleague", "Ignore"],
      correct: 1,
      feedback: [
        "❌ Wrong! Clicking could compromise your account.",
        "✅ Correct! Always verify with HR directly.",
        "❌ Wrong! Forwarding doesn’t help.",
        "❌ Wrong! Ignoring can delay resolution."
      ]
    }
  ],
  homemakers: [
    {
      text: "You receive a WhatsApp message: 'Win ₹50,000 by clicking here.' Safe?",
      options: ["Click link", "Ignore message", "Share in group", "Call sender"],
      correct: 1,
      feedback: [
        "❌ Wrong! Clicking may compromise security.",
        "✅ Correct! Ignore unknown messages.",
        "❌ Wrong! Sharing spreads risk.",
        "❌ Wrong! Calling may confirm your number."
      ]
    }
  ],
  rural: [
    {
      text: "Stranger visits and says: 'Give bank details for govt benefit.' Action?",
      options: ["Give details", "Refuse and verify", "Trust stranger", "Ignore completely"],
      correct: 1,
      feedback: [
        "❌ Wrong! Sharing details can cause fraud.",
        "✅ Correct! Always verify through official channels.",
        "❌ Wrong! Stranger cannot be trusted.",
        "❌ Wrong! Ignoring without verification may lose benefits."
      ]
    }
  ],
  seniors: [
    {
      text: "Caller claims to be bank staff asking OTP. What to do?",
      options: ["Share OTP", "Hang up and call bank", "Reply to caller", "Ignore"],
      correct: 1,
      feedback: [
        "❌ Wrong! Sharing OTP is dangerous.",
        "✅ Correct! Always verify by calling official bank number.",
        "❌ Wrong! Replying is unsafe.",
        "❌ Wrong! Ignoring may still allow repeated calls."
      ]
    }
  ]
};

let currentCategory = "";
let currentScenarioIndex = 0;

function Category(category) {
  currentCategory = category;
  currentScenarioIndex = 0;
  document.getElementById("category-screen").style.display = "none";
  document.getElementById("scenario-screen").style.display = "block";
  showScenario();
}

function showScenario() {
  const sc = scenarios[currentCategory][currentScenarioIndex];
  document.getElementById("scenario-text").innerText = sc.text;

  const optionsDiv = document.getElementById("option-buttons");
  optionsDiv.innerHTML = "";

  sc.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.classList.add("btn");
    btn.onclick = () => checkAnswer(i);
    optionsDiv.appendChild(btn);
  });

  document.getElementById("feedback").innerText = "";
  document.getElementById("next-btn").style.display = "none";
  document.getElementById("back-btn").style.display = "inline-block";
}

function checkAnswer(selected) {
  const sc = scenarios[currentCategory][currentScenarioIndex];
  document.getElementById("feedback").innerText = sc.feedback[selected];
  document.getElementById("next-btn").style.display = "block";
}

function nextScenario() {
  currentScenarioIndex++;
  if (currentScenarioIndex < scenarios[currentCategory].length) {
    showScenario();
  } else {
    document.getElementById("scenario-screen").innerHTML = `
      <h2>🎉 Case Study Completed!</h2>
      <p>You’ve completed all scenarios for ${currentCategory} category.</p>
      <button class="btn" onclick="location.reload()">Choose Another Category</button>
    `;
  }
}

function goBack() {
  document.getElementById("scenario-screen").style.display = "none";
  document.getElementById("category-screen").style.display = "block";
}
