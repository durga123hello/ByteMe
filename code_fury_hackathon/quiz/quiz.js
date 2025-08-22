const questions= {
      students: [
        { q: "You get a DM: “Free PUBG UC, click this link.", 
          options: ["Click immediately", "Ignore/Delete it"], 
          answer: 1 },
        { q: "Someone asks for your OTP to 'verify your student ID'. Safe?", 
          options: ["Yes", "No"], 
          answer: 1 },
        { q: "You get a UPI request from an unknown number. What do you do?", 
          options: ["Decline", "Accept"], 
          answer: 0 },
        { q: "You should share your password with your close friend. True or False?", 
          options: ["True", "False"], 
          answer: 1 },
        { q: "Which is safer?", 
          options: ["Public Wi-Fi banking", "Mobile data banking"], 
          answer: 1 },
        { q: "Friend asks you to log in to their account on your phone and save password. Safe?",
          option: ["Yes","No"],
          answer: 1 }
      ],
      professionals: [
        { q: "Email says: 'Your company account is locked, login here.' What should you check first?", 
          options: ["Sender’s email authenticity", "Click link immediately"], 
          answer: 0 },
        { q: "Boss messages on WhatsApp asking for urgent fund transfer. What do you do?", 
          options: ["Verify via call", "Send money immediately"], 
          answer: 0 },
        { q: "Receiving unknown QR code for payment → Safe?", 
          options: ["No", "Yes"], 
          answer: 0 },
        { q: "Best way to store work passwords?", 
          options: ["In a shared doc", "Password manager"], 
          answer: 1 },
        { q: "Phishing emails often contain:", 
          options: ["Spelling errors & urgency", "Professional clear info"], 
          answer: 0 }
      ],
      homemakers: [
        { q: "WhatsApp message: 'Win ₹50,000 by clicking link.' Safe?", options: ["Yes", "No"], answer: 1 },
        { q: "Caller claims appliance warranty, asks bank details. Safe?", options: ["Yes", "No"], answer: 1 },
        { q: "Email claims free grocery voucher. Action?", options: ["Click link", "Ignore"], answer: 1 },
        { q: "Friend shares unknown online offer. Safe?", options: ["Yes", "No"], answer: 1 },
        { q: "Unknown sender calls asking for UPI PIN. Safe?", options: ["Yes", "No"], answer: 1 }
      ],

      rural: [
        { q: "Stranger visits: 'Give bank details for govt benefit.' Action?", options: ["Yes", "No"], answer: 1 },
        { q: "Message claims: 'You won a free mobile phone.' Safe?", options: ["Yes", "No"], answer: 1 },
        { q: "Local agent asks for Aadhaar and bank info. Safe?", options: ["Yes", "No"], answer: 1 },
        { q: "SMS asks to click link for subsidy. Action?", options: ["Click link", "Ignore"], answer: 1 },
        { q: "Government benefits verified via official office. True?", options: ["True", "False"], answer: 0 }
      ],
      seniors: [
        { q: "Stranger calls: 'Share OTP to renew your pension.' Safe?", 
          options: ["Yes", "No"], 
          answer: 1 },
        { q: "Bank staff will ask for ATM PIN over call. True or False?", 
          options: ["True", "False"], 
          answer: 1 },
        { q: "If you suspect fraud, you should:", 
          options: ["Call 1930 helpline", "Ignore and stay silent"], 
          answer: 0 },
        { q: "Message says: 'Lottery won ₹1 crore! Send ₹1000 to claim.' Safe?", 
          options: ["Yes", "No"], 
          answer: 1 },
        { q: "Safer way to get help:", 
          options: ["Ask trusted family/bank staff", "Respond to unknown callers"], 
          answer: 0 }
      ]
    };

    let currentCategory = "";
    let currentQuestionIndex = 0;
    let score = 0;

    function startQuiz(category) {
      currentCategory = category;
      currentQuestionIndex = 0;
      score = 0;
      document.getElementById("category-screen").style.display = "none";
      document.getElementById("quiz-screen").style.display = "block";
      showQuestion();
    }

    function showQuestion() {
      const questionObj = questions[currentCategory][currentQuestionIndex];
      document.getElementById("question-text").innerText = questionObj.q;
      const buttonsDiv = document.getElementById("answer-buttons");
      buttonsDiv.innerHTML = "";
      questionObj.options.forEach((option, i) => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.classList.add("btn");
        btn.onclick = () => checkAnswer(i);
        buttonsDiv.appendChild(btn);
      });
      document.getElementById("next-btn").style.display = "none";
      document.getElementById("result").innerText = "";
    }

    function checkAnswer(selected) {
      const questionObj = questions[currentCategory][currentQuestionIndex];
      if (selected === questionObj.answer) {
        score++;
        document.getElementById("result").innerText = "Correct!";
      } else {
        document.getElementById("result").innerText = "Wrong!";
      }
      document.getElementById("next-btn").style.display = "block";
    }

    function nextQuestion() {
      currentQuestionIndex++;
      if (currentQuestionIndex < questions[currentCategory].length) {
        showQuestion();
      } else {
        document.getElementById("quiz-screen").innerHTML = 
          `<h3>Quiz Finished!</h3>
           <p>Your Score: ${score}/${questions[currentCategory].length}</p>
           <button class="btn" onclick="location.reload()">Back to Categories</button>`;
      }
    }