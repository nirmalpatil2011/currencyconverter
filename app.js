const BaseURL = "https://v6.exchangerate-api.com/v6/3b6fce296a15778ec38ceeb2/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for(let select of dropdowns){
    for(let code in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = code;
        newOption.value = code;
        if(select.name === "from" && code==="USD"){
            newOption.selected = "selected";
        }
        else if(select.name === "to" && code==="INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);

        
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    })
}

const updateFlag  = (element) => {
let code = element.value;
console.log(code);
let countryCode = countryList[code];
let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
let img = element.parentElement.querySelector("img");
img.src = newsrc;
}


btn.addEventListener("click",async(evt) =>{

    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if(amtVal ==="0" || amtVal<0){
    amtVal = 1;
    amount.value = "1";
}

    //console.log(fromcurr.value, tocurr.value);
    // let json = fetch(`/currencies/{fromcurr}`)
    // let rate = json[fromcurr][tocurr];
    // console.log(rate);

    const URL = `${BaseURL}/${fromcurr.value}`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.conversion_rates;
    let ratef = rate[tocurr.value];

    let finalamt = amount.value * ratef;
    console.log(finalamt);

    msg.innerText = `${amtVal}  ${fromcurr.value} = ${finalamt}  ${tocurr.value}`;
    


});