// Close modal
/*nction closeModal() {
  document.getElementById("sosModal").style.display = "none";
  document.getElementById("guidelinesBox").style.display = "none";
}

// Show guidelines
function showGuidelines(action) {
  const box = document.getElementById("guidelinesBox");
  const text = document.getElementById("guidelinesText");

  if (action === "block") {
    text.innerHTML = "📵 To block a suspicious number:<br>1. Open your phone’s call settings.<br>2. Go to Block/Spam.<br>3. Add the number.<br><b>This prevents further calls.</b>";

  // Create "Go to Home Page" button
  const homeBtn = document.createElement("button");
  homeBtn.innerText = "Go to Home Page";
  homeBtn.style.padding = "10px 20px";
  homeBtn.style.fontSize = "16px";
  homeBtn.style.cursor = "pointer";
  homeBtn.style.marginTop = "50px";
  } 
  // Redirect when button is clicked
  homeBtn.addEventListener("click", function() {
    window.location.href = "index/index.html"; // change this to your home page path
  });

  // Add the button to the body
  document.body.appendChild(homeBtn);


  else if (action === "report") {
    text.innerHTML = "⚠ To report fraud:<br>1. Note down details (number, message, amount).<br>2. File a report via <a href='https://cybercrime.gov.in' target='_blank'>cybercrime.gov.in</a> or your local police.<br><b>Act quickly to avoid losses!</b>";
  }
  else if (action === "helpline") {
    text.innerHTML = "☎ <b>About Helpline 1930:</b><br>1930 is India’s official National Cyber Crime Helpline.<br><br>" +
                     "👉 Call 1930 immediately if you have been a victim of online financial fraud.<br>" +
                     "👉 Provide transaction details, account number, phone number used, and time of fraud.<br>" +
                     "👉 They will help block the fraudulent transaction and guide you on next steps.<br><br>" +
                     "<b>Tip:</b> Act within the first few hours — it greatly increases the chances of recovering your money.";
  }

  box.style.display = "block";
}*/
// Close modal and show "Go to Home Page" button
function closeModal() {
  // Hide the modal
  document.getElementById("sosModal").style.display = "none";
  document.getElementById("guidelinesBox").style.display = "none";

  // Create "Go to Home Page" button
  const homeBtn = document.createElement("button");
 // homeBtn.innerText = "Go to Home Page";
  //homeBtn.className = "box"; // apply the CSS class

  // Redirect when button is clicked
  homeBtn.addEventListener("click", function() {
    window.location.href = "index.html"; // update path if needed
  });

  // Add button to the body
  //document.body.appendChild(homeBtn);
}
 


// Show guidelines (unchanged, just handle displaying guidelines)
function showGuidelines(action) {
  const box = document.getElementById("guidelinesBox");
  const text = document.getElementById("guidelinesText");

  if (action === "block") {
    text.innerHTML = "📵 To block a suspicious number:<br>1. Open your phone’s call settings.<br>2. Go to Block/Spam.<br>3. Add the number.<br><b>This prevents further calls.</b>";
  } 
  else if (action === "report") {
    text.innerHTML = "⚠ To report fraud:<br>1. Note down details (number, message, amount).<br>2. File a report via <a href='https://cybercrime.gov.in' target='_blank'>cybercrime.gov.in</a> or your local police.<br><b>Act quickly to avoid losses!</b>";
  }
  else if (action === "helpline") {
    text.innerHTML = "☎ <b>About Helpline 1930:</b><br>1930 is India’s official National Cyber Crime Helpline.<br><br>" +
                     "👉 Call 1930 immediately if you have been a victim of online financial fraud.<br>" +
                     "👉 Provide transaction details, account number, phone number used, and time of fraud.<br>" +
                     "👉 They will help block the fraudulent transaction and guide you on next steps.<br><br>" +
                     "<b>Tip:</b> Act within the first few hours — it greatly increases the chances of recovering your money.";
  }

  box.style.display = "block";
}

