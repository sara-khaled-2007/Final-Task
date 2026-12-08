function sayHello(){
document.getElementById("welcome").innerText = "أهلاً بيكي في بحث سرسوره 🌸";
alert("أهلاً بيكي في بحث سرسوره ❤️");
}
function changeColor(){
document.body.classList.toggle("dark");
}
function toggleSection(){
var x = document.getElementById("summary");
if(x.style.display === "none"){x.style.display = "block";}
else{x.style.display = "none";}
}
