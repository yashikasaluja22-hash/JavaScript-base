// ONE WAY TO GTE USER INPUT IS BY USING PROMPT METHOD
let username = window.prompt("Enter ur name: ");
console.log("Hello", username);

//OTHER WAY TO GET USER INPUT IS BY USING HTML INPUT ELEMENT AND GETTING VALUE USING JAVASCRIPT 
document.getElementById("mybutton").onclick = function(){
    let username1 = document.getElementById("myinput").value;
    document.getElementById("mylabel").innerHTML = "Hello, " + username1;
}