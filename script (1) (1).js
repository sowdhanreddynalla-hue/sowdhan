// Edit Skills function
function editSkills(id) {
  const p = document.getElementById(id);
  const currentSkills = p.innerText;

  // Create input box
  const input = document.createElement("input");
  input.type = "text";
  input.value = currentSkills;
  input.style.width = "90%";
  input.id = id + "Input";

  // Create Save button
  const saveBtn = document.createElement("button");
  saveBtn.innerText = "Save";
  saveBtn.style.marginTop = "5px";
  saveBtn.onclick = function () {
    const newSkills = document.getElementById(id + "Input").value;
    p.innerText = newSkills;

    // Save to localStorage
    localStorage.setItem(id, newSkills);

    // Remove input and button
    p.style.display = "block";
    input.remove();
    saveBtn.remove();
  };

  // Hide current text
  p.style.display = "none";

  // Append input and save button
  p.parentNode.appendChild(input);
  p.parentNode.appendChild(saveBtn);
}

// Load saved skills from localStorage on page load
window.onload = function () {
  if (localStorage.getItem("isLoggedIn") === "true") {
    showHome();

    const savedTeach = localStorage.getItem("teachSkills");
    function openTeachVideos() {
  // Videos for skills you teach
  window.open("https://www.youtube.com/results?search_query=photoshop+tutorial", "_blank");
}
    
    const savedLearn = localStorage.getItem("learnSkills");
    function openLearnVideos() {
  // Videos for skills you learn
  window.open("https://www.youtube.com/results?search_query=guitar+lessons", "_blank");
}


    if (savedTeach) document.getElementById("teachSkills").innerText = savedTeach;
    if (savedLearn) document.getElementById("learnSkills").innerText = savedLearn;
  }
};