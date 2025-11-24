let address = prompt("Enter a http-address", "http://www.ufa.com.ua/utilites/hdd/out.php?sort=2");

let protocol = "";
let host = "";
let path = "";
let filename = "";
let request = "";

function SeparateHTTP(address){
    document.writeln("Address: " + address + "<br>");
    
    let pos1 = address.indexOf(":");
    protocol = address.substring(0, pos1);
    document.writeln("Protocol: " + protocol + "<br>");

    let addr = address.substring(pos1 + 3);
    let pos2 = addr.indexOf("/");
    host = addr.substring(0, pos2);
    document.writeln("Host: " + host + "<br>");

    let afterHost = addr.substring(pos2);
    let pos3 = afterHost.indexOf("?");
    let fullPath;

    if (pos3 !== -1) {
        fullPath = afterHost.substring(0, pos3);
        request = afterHost.substring(pos3 + 1);
    } else {
        fullPath = afterHost;
        request = "";
    }

    let lastSlash = fullPath.lastIndexOf("/");
    path = fullPath.substring(0, lastSlash + 1);
    filename = fullPath.substring(lastSlash + 1);

    document.writeln("Path: " + path + "<br>");
    document.writeln("Filename: " + filename + "<br>");
    document.writeln("Request: " + request + "<br>");
}
SeparateHTTP(address);