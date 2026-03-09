function selectMatch(match){
document.getElementById("match").value = match;
}

document.getElementById("bookingForm").addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("name").value;

const match=document.getElementById("match").value;

const tickets=document.getElementById("tickets").value;

document.getElementById("message").innerText=
"✅ "+name+" booked "+tickets+" ticket(s) for "+match;

});