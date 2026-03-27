const header = document.getElementById("second-header");

const btn1 = document.getElementById("btn1");

btn1.addEventListener("click", function () {
  header.innerHTML = "Third P Tag";
  header.style.backgroundColor = "green";
});
