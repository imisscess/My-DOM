window.onload = function() {
  document.getElementById("btnchange").onclick = function() {
    document.getElementById("myText").innerText = "Na change noon, imo man gi pindot gud!!";
  };

  document.getElementById("btnadd").onclick = function() {
    let myList = document.getElementById("myList");
    let li = myList.querySelector("li");

    if (!li) {
      li = document.createElement("li");
      li.innerText = "GUITAR";
      myList.appendChild(li);
    } else {
      li.innerText = li.innerText === "GUITAR" ? "CYCLING" : "SLEEPING";
    }
  };

  document.getElementById("btnremove").onclick = function() {
    let myList = document.getElementById("myList");
    if (myList) {
      myList.innerHTML = "";
    }
  };
};