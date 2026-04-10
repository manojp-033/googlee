var modal = document.querySelector(".modal");
var trigger = document.querySelector(".trigger");
var closeButton = document.querySelector(".close-button");

function toggleModal() {
    modal.classList.toggle("show-modal");
}
function windowOnClick(event) {
    if(event.target === modal){
        toggleModal();
    }
 }
 trigger.addEventListener("click", toggleModal);
 closeButton.addEventListener("click", toggleModal);
 window.addEventListener("click",windowOnClick);
 (function (){
    document.querySelector(".nav-button").addEventListener(
        "click",
        function(){
            this.parentNode.parentNode.classList.toggle("closed");
        },
        false
    );
 })();
  function disableElement() {
 Document.getElementById("btn1").disabled = true;
 };
function myfunction(){
    document.getElementById(".form1").onsubmit();
    };

