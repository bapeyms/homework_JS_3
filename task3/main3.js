let address = [];
address = prompt("Enter a http-address", "http://www.ufa.com.ua/utilites/hdd/out.php?sort=2");
let protocol = "";
let host = "";
let path = "";
let filename = "";
let request = "";

function SeparateHTTP(address){
    let pos1 = address.indexOf(":");
    protocol = address.substring(0, pos1);
    document.writeln("Protocol: " + protocol);
}
SeparateHTTP(address);