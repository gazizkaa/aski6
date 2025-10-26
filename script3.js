function changeColor() {
  document.getElementById("colorBox").style.backgroundColor = "pink";
}

function resetColor() {
  document.getElementById("colorBox").style.backgroundColor = "lightgray";
}

function displayInput() {
  document.getElementById("displayText").innerText = document.getElementById("keyInput").value;
}
