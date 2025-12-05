
const micContainer = document.querySelector(".symbol");
const micIcon = micContainer.querySelector("i");
let isRecording = false;
micContainer.style.backgroundColor = "red";  
let notesArray = [];
const notesContainer = document.querySelector(".notes");


micContainer.addEventListener("click", function(){
    if (!isRecording) {
        
        isRecording = true;

        micContainer.style.backgroundColor = "green";
        micIcon.classList.remove("fa-microphone-slash");
        micIcon.classList.add("fa-microphone");

        startRecording();   

    } else {
        
        isRecording = false;

        micContainer.style.backgroundColor = "red";
        micIcon.classList.remove("fa-microphone");
        micIcon.classList.add("fa-microphone-slash");

        stopRecording();   
    }
});

// SPEECH RECOGNITION SETUP

window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = true; 
recognition.continuous = true;    

const textArea = document.querySelector(".text-box textarea");


// START RECORDING

function startRecording() {
    console.log("Recognition started"); 

    recognition.start();

    recognition.onstart = () => console.log("🎤 Listening...");
    recognition.onerror = (e) => console.log("Error:", e.error);
    recognition.onend = () => console.log("🛑 Stopped");
recognition.onresult = (event) => {
    console.log("RESULT EVENT:", event);

    let transcript = event.results[event.resultIndex][0].transcript;
    let isFinal = event.results[event.resultIndex].isFinal;

    console.log("TRANSCRIPT:", transcript, " | Final:", isFinal);

    if (isFinal) {
        textArea.value += " " + transcript.trim();
    }
}
};
// STOP RECORDING

function stopRecording() {
    recognition.stop();
}

//Save Ticket

const saveBtn = document.querySelector(".save");


saveBtn.addEventListener("click", () => {
    const text = textArea.value.trim();

    if (text === "") {
        alert("Text box is empty!");
        return;
    }

    const date = new Date().toLocaleDateString();

    // Add new note to screen
    createTicket(date, text);

    // Add new note to array
    notesArray.push({ date, message: text });

    // Save to localStorage
    localStorage.setItem("notes", JSON.stringify(notesArray));

    textArea.value = "";
});

const deleteBtn = document.querySelector(".delete-btn");
deleteBtn.addEventListener("click", () => {

    if (notesArray.length === 0) {
        alert("No notes to delete!");
        return;
    }

    // Remove latest note from array
    notesArray.pop();

    // Update localStorage
    localStorage.setItem("notes", JSON.stringify(notesArray));

    // Remove latest ticket from UI
    const lastTicket = notesContainer.querySelector(".ticket:last-child");
    if (lastTicket) lastTicket.remove();
});




const filterBtn = document.querySelector(".filter-btn");

filterBtn.addEventListener("click", function()  {
    let filterDate = prompt("Enter date to filter (MM/DD/YYYY):");

    
    if (!filterDate) {
        showAllNotes();
        return;
    }

    filterDate = filterDate.trim();

    const tickets = notesContainer.querySelectorAll(".ticket");

    tickets.forEach(ticket => {
        const dateText = ticket.querySelector(".date").textContent.trim();

        if (dateText === filterDate) {
            ticket.style.display = "block";   
        } else {
            ticket.style.display = "none";    
        }
    });
});


function showAllNotes() {
    const tickets = notesContainer.querySelectorAll(".ticket");
    tickets.forEach(ticket => {
        ticket.style.display = "block";
    });
}


function loadNotes() {
    const storedNotes = JSON.parse(localStorage.getItem("notes"));

    if (storedNotes && storedNotes.length > 0) {

        // Load saved notes into memory
        notesArray = storedNotes;

        // Render each saved note
        notesArray.forEach(note => {
            createTicket(note.date, note.message);
        });

    } else {
        // Look for a static ticket in HTML
const staticTicket = document.querySelector(".ticket");

if (staticTicket) {
    const staticDate = staticTicket.querySelector(".date").textContent.trim();
    const staticMessage = staticTicket.querySelector(".message").textContent.trim();

    // Insert into notes array
    notesArray = [{ date: staticDate, message: staticMessage }];
    localStorage.setItem("notes", JSON.stringify(notesArray));

    // Remove static ticket from HTML to avoid duplication
    notesContainer.innerHTML = "";

    // Render it from storage
    createTicket(staticDate, staticMessage);
}
else {
    // No static ticket found; initialize empty storage
    notesArray = [];
    localStorage.setItem("notes", JSON.stringify(notesArray));
}

        notesArray = [{ date: staticDate, message: staticMessage }];
        localStorage.setItem("notes", JSON.stringify(notesArray));
        notesContainer.innerHTML = "";
        createTicket(staticDate, staticMessage);
    }
}

loadNotes();


function createTicket(date, message) {
    const ticket = document.createElement("div");
    ticket.classList.add("ticket");

    const dateDiv = document.createElement("div");
    dateDiv.classList.add("date");
    dateDiv.textContent = date;

    const lineDiv = document.createElement("div");
    lineDiv.classList.add("line");

    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message");
    messageDiv.textContent = message;

    ticket.appendChild(dateDiv);
    ticket.appendChild(lineDiv);
    ticket.appendChild(messageDiv);

    notesContainer.appendChild(ticket);
}



