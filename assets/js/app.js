// Search Function
function searchDestination() {

    let input = document.getElementById("search").value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        let place = card.querySelector("h3").innerText.toLowerCase();

        if(place.includes(input)){
            card.style.display = "block";
        }else{
            card.style.display = "none";
        }

    });

}

// Booking Form
document.getElementById("bookingForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let place = document.getElementById("place").value;
    let date = document.getElementById("date").value;

    if(name === "" || email === "" || place === "" || date === ""){
        alert("Please fill all fields.");
        return;
    }

    document.getElementById("message").innerHTML =
    "🎉 Booking Confirmed!<br><br>" +
    "<b>Name:</b> " + name + "<br>" +
    "<b>Destination:</b> " + place + "<br>" +
    "<b>Date:</b> " + date;

    document.getElementById("bookingForm").reset();

});