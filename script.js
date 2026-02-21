let xp = localStorage.getItem("xp") ? parseInt(localStorage.getItem("xp")) : 0;
updateXP();

function completeModule(points){
  xp += points;
  localStorage.setItem("xp", xp);
  alert("🎉 You earned " + points + " XP!");
  updateXP();
}

function updateXP(){
  let level = Math.floor(xp / 100) + 1;
  if(document.getElementById("xpText")){
    document.getElementById("xpText").innerText = "XP: " + xp;
    document.getElementById("level").innerText = level;
    document.getElementById("xpBar").style.width = (xp % 100) + "%";
  }
}

function analyzeSkills(){
  let skills = document.getElementById("skillsInput").value;
  let result = document.getElementById("result");

  if(skills.includes("HTML") || skills.includes("JavaScript")){
    result.innerHTML = "<h3>Recommended Career: Frontend Developer 🚀</h3>";
  } else {
    result.innerHTML = "<h3>Recommended Career: Software Developer 💻</h3>";
  }
}

function logout(){
  localStorage.clear();
  window.location.href="index.html";
}