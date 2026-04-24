const submit = document.querySelector(".submit");
const popupBox = document.querySelector(".popup-box");
const ok = document.querySelector(".ok");

function run() {
  popupBox.classList.toggle("dontShow");
  submit.classList.toggle("dontShow");
}

submit.addEventListener("click", run);
ok.addEventListener("click", run);