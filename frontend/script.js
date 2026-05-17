// ==========================
// SHOW REGISTER
// ==========================

function showRegister(){

    document.getElementById(
        "loginForm"
    ).style.display = "none";

    document.getElementById(
        "registerForm"
    ).style.display = "block";

}



// ==========================
// SHOW LOGIN
// ==========================

function showLogin(){

    document.getElementById(
        "registerForm"
    ).style.display = "none";

    document.getElementById(
        "loginForm"
    ).style.display = "block";

}



// ==========================
// REGISTER USER
// ==========================

async function registerUser(){

    let email =
    document.getElementById(
        "registerEmail"
    ).value;

    let password =
    document.getElementById(
        "registerPassword"
    ).value;

    try{

        let response =
        await fetch(
            "http://localhost:8080/register",
            {

                method: "POST",

                headers: {

                    "Content-Type":
                    "application/json"

                },

                body: JSON.stringify({

                    email: email,
                    password: password

                })

            }
        );

        let result =
        await response.text();

        alert(result);

    }

    catch(error){

        alert("Registration Failed");

    }

}



// ==========================
// LOGIN USER
// ==========================

async function loginUser(){

    let email =
    document.getElementById(
        "loginEmail"
    ).value;

    let password =
    document.getElementById(
        "loginPassword"
    ).value;

    try{

        let response =
        await fetch(
            "http://localhost:8080/login",
            {

                method: "POST",

                headers: {

                    "Content-Type":
                    "application/json"

                },

                body: JSON.stringify({

                    email: email,
                    password: password

                })

            }
        );

        let result =
        await response.text();

        if(result === "Login Successful"){

            window.location.href =
            "events.html";

        }

        else{

            alert(result);

        }

    }

    catch(error){

        alert("Login Failed");

    }

}



// ==========================
// LOAD EVENTS
// ==========================

async function loadEvents(){

    try{

        let response =
        await fetch("http://localhost:8080/events");

        let events =
        await response.json();

        let container =
        document.getElementById("event-container");

        if(container == null){

            return;

        }

        container.innerHTML = "";

        events.forEach(event => {

            container.innerHTML += `

            <div class="event-card">

                <h2>
                    ${event.title}
                </h2>

                <p>
                    Date: ${event.date}
                </p>

                <p>
                    Location: ${event.location}
                </p>

                <button onclick="bookEvent('${event.title}')">
                    Book Now
                </button>

                <button onclick="deleteEvent(${event.id})">
                    Delete
                </button>

            </div>

            `;

        });

    }

    catch(error){

        console.log(error);

        alert("Cannot load events");

    }

}



// ==========================
// ADD EVENT
// ==========================

async function addEvent(){

    let title =
    document.getElementById("title").value;

    let date =
    document.getElementById("date").value;

    let location =
    document.getElementById("location").value;

    let eventData = {

        title: title,
        date: date,
        location: location

    };

    try{

        let response =
        await fetch("http://localhost:8080/addEvent", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(eventData)

        });

        let result =
        await response.text();

        alert(result);

        loadEvents();

    }

    catch(error){

        alert("Cannot add event");

    }

}



// ==========================
// SEARCH EVENTS
// ==========================

function searchEvents(){

    let input =
    document.getElementById("searchInput")
    .value.toLowerCase();

    let cards =
    document.getElementsByClassName("event-card");

    for(let i = 0; i < cards.length; i++){

        let text =
        cards[i].innerText.toLowerCase();

        if(text.includes(input)){

            cards[i].style.display =
            "block";

        }

        else{

            cards[i].style.display =
            "none";

        }

    }

}



// ==========================
// BOOK EVENT
// ==========================

function bookEvent(title){

    document.getElementById(
        "ticketEventName"
    ).innerText =
    title;

    document.getElementById(
        "ticketModal"
    ).style.display =
    "flex";

    document.getElementById(
        "qrcode"
    ).innerHTML = "";

    new QRCode(
        document.getElementById("qrcode"),
        {
            text: title,
            width: 200,
            height: 200
        }
    );

}



// ==========================
// CLOSE MODAL
// ==========================

function closeModal(){

    document.getElementById(
        "ticketModal"
    ).style.display =
    "none";

}



// ==========================
// DELETE EVENT
// ==========================

async function deleteEvent(id){

    try{

        let response =
        await fetch(
            `http://localhost:8080/deleteEvent/${id}`,
            {
                method: "DELETE"
            }
        );

        let result =
        await response.text();

        alert(result);

        loadEvents();

    }

    catch(error){

        alert("Cannot delete event");

    }

}



// ==========================
// DARK MODE
// ==========================

function toggleDarkMode(){

    document.body.classList.toggle(
        "dark-mode"
    );

}



// ==========================
// LOGOUT
// ==========================

function logoutUser(){

    window.location.href =
    "index.html";

}



// ==========================
// CHATBOT TOGGLE
// ==========================

function toggleChatbot(){

    let chatbot =
    document.getElementById("chatbot");

    if(chatbot.style.display === "block"){

        chatbot.style.display =
        "none";

    }

    else{

        chatbot.style.display =
        "block";

    }

}



// ==========================
// AI BOT
// ==========================

async function sendMessage(){

    let input =
    document.getElementById("chatInput");

    let chatMessages =
    document.getElementById("chatMessages");

    let message =
    input.value;

    if(message === ""){

        return;

    }

    chatMessages.innerHTML +=

    `<p><b>You:</b> ${message}</p>`;

    input.value = "";

    try{

        let response =
        await fetch("http://localhost:8080/chat", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                message: message

            })

        });

        let result =
        await response.text();

        chatMessages.innerHTML +=

        `<p><b>Bot:</b> ${result}</p>`;

    }

    catch(error){

        chatMessages.innerHTML +=

        `<p><b>Bot:</b> AI Bot Server Error</p>`;

    }

}



// ==========================
// ENTER KEY SUPPORT
// ==========================

document.addEventListener(
    "keydown",
    function(event){

        if(event.key === "Enter"){

            let chatInput =
            document.getElementById(
                "chatInput"
            );

            if(chatInput &&
               document.activeElement === chatInput){

                sendMessage();

            }

        }

    }
);



// ==========================
// AUTO LOAD EVENTS
// ==========================

loadEvents();