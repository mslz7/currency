let elForm = document.querySelector(".hero__first");
let elInput = document.querySelector(".hero__input");
let elSelect = document.querySelector(".hero__main-select0");
let elResetBtn =document.querySelector(".hero__second-btn");
let elResult = document.querySelector(".hero__input-result");
let UZS_TO_USD = 12238.59;
let UZS_TO_RUBL = 159.32;
let UZS_TO_EURO = 14496.0;

elForm.addEventListener("submit", (e) =>{
    e.preventDefault();
    if(elSelect.value === "USD") {
        let input = elInput.value.trim();
        let result = input /UZS_TO_USD
        let main
    }
})