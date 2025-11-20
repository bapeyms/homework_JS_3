let invalid = "0123456789!@#$%^&*()_+=-[]{}|\\/;:'\"~?<>№";
let fullname;

function NameCheck(fullname, invalid){
    for (let i = 0; i < fullname.length; i++){
        if (invalid.includes(fullname[i])){
            return false;
        }
    }
    return true;
}
do{
    fullname = prompt("Enter a fullname", "Surname Name Patronymic");
    if(NameCheck(fullname,invalid)){
    alert("Fullname " + fullname + " is valid!");
    }
    else{
        alert("Invalid symbol!");
    }
} while(fullname === null || !NameCheck(fullname,invalid));
