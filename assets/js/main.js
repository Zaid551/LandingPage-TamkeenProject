let lightMode = document.getElementById("lightMode");
let header = document.getElementById("header");
let checkMode = localStorage.getItem("mode-color");

if(checkMode === "light"){
  document.body.classList.add("light")
}

lightMode.addEventListener("click", function(){
  document.body.classList.toggle("light")
  if(checkMode === "light"){
    localStorage.removeItem("mode-color")
  }else{
    localStorage.setItem("mode-color", "light")
  }
})