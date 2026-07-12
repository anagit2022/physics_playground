let connectButton;

let consoleDiv;

let port;

let writer;

let reader;

function setup(){

    noCanvas();

    connectButton = createButton("Connect Printer");
    connectButton.parent("buttons");

    connectButton.mousePressed(connectPrinter);

    consoleDiv = select("#console");


}

async function connectPrinter(){

    port = await navigator.serial.requestPort();

    await port.open({

        baudRate:115200

    });

    console.log("Connected!");

}
