// =====================================================
// Motion Workspace
// Step 1 - Connect, Send and Receive
// =====================================================

// ----------------------------
// Variables
// ----------------------------

let connectButton;
let sendButton;

let consoleDiv;

let port;
let writer;
let reader;

let decoder = new TextDecoder();

// ----------------------------
// Setup
// ----------------------------

function setup(){

    noCanvas();

    // Connect button
    connectButton = createButton("Connect Printer");
    connectButton.parent("buttons");
    connectButton.mousePressed(connectPrinter);

    // Send button
    sendButton = select("#sendButton");
    sendButton.mousePressed(sendInputGcode);

    // Conversation window
    consoleDiv = select("#console");

}

// =====================================================
// Connect to Printer
// =====================================================

async function connectPrinter(){

    try{

        // Ask user to choose printer
        port = await navigator.serial.requestPort();

        // Open serial connection
        await port.open({

            baudRate:115200

        });

        // Create writer
        writer = port.writable.getWriter();

        // Create reader
        reader = port.readable.getReader();

        addMessage("Connected to printer.");

        // Start listening
        readPrinter();

    }

    catch(error){

        console.error(error);

        addMessage("Connection failed.");

    }

}

// =====================================================
// Send one G-code command
// =====================================================

async function sendGcode(command){

    if(!writer){

        addMessage("Printer not connected.");

        return;

    }

    const encoder = new TextEncoder();

    await writer.write(

        encoder.encode(command + "\n")

    );

    addMessage(">> " + command);

}

// =====================================================
// Send from input box
// =====================================================

async function sendInputGcode(){

    let input = select("#gcodeInput");

    let command = input.value().trim();

    if(command == "") return;

    await sendGcode(command);

    // Clear input

    input.value("");

    // Cursor back in box

    input.elt.focus();

}

// =====================================================
// Read printer messages
// =====================================================

async function readPrinter(){

    while(true){

        const {value, done} = await reader.read();

        if(done){

            addMessage("Reader closed.");

            break;

        }

        let message = decoder.decode(value);

        if(message.trim() != ""){

            addMessage("<< " + message);

        }

    }

}

// =====================================================
// Add text to conversation
// =====================================================

function addMessage(text){

    consoleDiv.html(

        consoleDiv.html() +

        text +

        "<br>"

    );

    // Scroll to bottom

    consoleDiv.elt.scrollTop = consoleDiv.elt.scrollHeight;

}
