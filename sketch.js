let connectButton;

let consoleDiv;

let port;

let writer;

let reader;

function setup(){

    noCanvas();

    // Create Connect button

    connectButton = createButton("Connect Printer");

    connectButton.parent("buttons");

    connectButton.mousePressed(connectPrinter);

    // Console

    consoleDiv = select("#console");

}

// ------------------------------------
// Connect to printer
// ------------------------------------

async function connectPrinter(){

    // Ask user which serial device to connect to

    port = await navigator.serial.requestPort();

    // Open serial port

    await port.open({

        baudRate:115200

    });

    // Create writer

    writer = port.writable.getWriter();

    // Create reader

    reader = port.readable.getReader();

    console.log("Connected!");

    // We will make this function later

    readPrinter();

    // Test command

    //await sendGcode("G28");

}

// ------------------------------------
// Send one line of G-code
// ------------------------------------

async function sendGcode(command){

    const encoder = new TextEncoder();

    await writer.write(

        encoder.encode(command + "\n")

    );

    console.log(command);

}

// ------------------------------------
// Read data from printer
// ------------------------------------

async function readPrinter(){

    while(true){

        const {value, done} = await reader.read();

    }

}
