 // Hämta ul elementet
let ul = document.querySelector("ul");
// Hämta input elementet
let input = document.querySelector("#extra");
function lägg_till(){
    // Hämta det som står skrivet i input elemnente och spara det
    //skapa ett li element
    let li = document.createElement("li");
    li.textContent=input.value
    //säätt texten i li element från input
    //lägg in li elementet i ul
    ul.appendChild(li);
    input.value="";
}