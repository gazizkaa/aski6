function changeText() {
  document.getElementById("textPara").innerText = "The paragraph text has been changed!";
}

function changeBackground() {
  document.getElementById("styleBox").style.backgroundColor = "lightblue";
}

function changeFontSize() {
  document.getElementById("styleBox").style.fontSize = "24px";
}

function addItem() {
  let li = document.createElement("li");
  li.textContent = "New Item";
  document.getElementById("itemList").appendChild(li);
}

function removeItem() {
  let list = document.getElementById("itemList");
  if (list.lastElementChild) list.removeChild(list.lastElementChild);
}
