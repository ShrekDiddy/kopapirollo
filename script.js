
let userPoint = 0;
let computerPoint = 0;
let gameOver = false;

let users = [
    {
        usernev: "superadmin",
        useremail: "superadmin@admin.hu"
    }
]

function jatek(userChoice) {

    if (gameOver) return;

    let valasztasok = ["ko", "papir", "ollo"];
    let random = Math.floor(Math.random() * 3);

    document.getElementById("ko").style.borderWidth = "0px";
    document.getElementById("papir").style.borderWidth = "0px";
    document.getElementById("ollo").style.borderWidth = "0px";

    document.getElementById(userChoice).style.borderWidth = "5px";

    let computerChoice = valasztasok[random];

    document.getElementById("gepValasztott").src =
        `img/${computerChoice}.png`;

    if (
        (userChoice == "ko" && computerChoice == "papir") ||
        (userChoice == "papir" && computerChoice == "ollo") ||
        (userChoice == "ollo" && computerChoice == "ko")
    ) {
        computerPoint++;

        document.getElementById("computerPont").innerHTML = computerPoint;
        document.getElementById("eredmeny").innerHTML = "Eredmény: A gép nyert";
    }

    else if (
        (userChoice == "ko" && computerChoice == "ollo") ||
        (userChoice == "papir" && computerChoice == "ko") ||
        (userChoice == "ollo" && computerChoice == "papir")
    ) {
        userPoint++;

        document.getElementById("userPont").innerHTML = userPoint;
        document.getElementById("eredmeny").innerHTML = `Eredmény: ${usernev} nyert`;
    }

    else {
        document.getElementById("eredmeny").innerHTML = "Eredmény: Döntetlen";
    }

    if (userPoint >= 10 || computerPoint >= 10) {

        gameOver = true;

        if (userPoint >= 10) {
            document.getElementById("eredmeny").innerHTML =
                "Végeredmény: Te nyertél!";
        }
        else {
            document.getElementById("eredmeny").innerHTML =
                "Végeredmény: A gép nyert!";
        }

        
        document.getElementById("ko").style.pointerEvents = "none";
        document.getElementById("papir").style.pointerEvents = "none";
        document.getElementById("ollo").style.pointerEvents = "none";

        
        document.getElementById("restartSzoveg").style.display = "block";
        document.getElementById("restartGomb").style.display = "inline-block";
    }
}


function restart() {

    
    userPoint = 0
    computerPoint = 0
    gameOver = false

    document.getElementById("userPont").innerHTML = userPoint
    document.getElementById("computerPont").innerHTML = computerPoint

    
    document.getElementById("eredmeny").innerHTML = "Eredmény: Válassz!"

    
    document.getElementById("ko").style.borderWidth = "0px"
    document.getElementById("papir").style.borderWidth = "0px"
    document.getElementById("ollo").style.borderWidth = "0px"

    
    document.getElementById("ko").style.pointerEvents = "auto"
    document.getElementById("papir").style.pointerEvents = "auto"
    document.getElementById("ollo").style.pointerEvents = "auto"
    
    document.getElementById("restartSzoveg").style.display = "none"
    document.getElementById("restartGomb").style.display = "none"
}
function bejelentkezes(){
    
   
}
function regisztracio(){

    let email = document.getElementById("email").value
    let nev = document.getElementById("username").value

    if(!users.includes(nev))
    {
        if(email == "" || nev == "")
        {
            document.getElementById("uzenet").innerHTML ="Kérem töltse ki mindkét mezőt"
        }

    else if (!email.includes("@gmail.com"))
        {
            document.getElementById("uzenet").innerHTML ="Nem megfelelő email"
        }
    else if (nev.length < 8 || nev.length > 20)
        {
            document.getElementById("uzenet").innerHTML ="Nem megfelelő felhasználónév(8 és 20 karakter között)"
        }
    else
        {
            document.getElementById("uzenet").innerHTML ="Sikeres bejelentkezés"
            document.getElementById("uzenet").style.color = "green"
            users.push({usernev: nev, email: email})
            console.log(users)
        }
    }
    else if(users.includes(nev))
    {
        document.getElementById("uzenet").innerHTML ="A fiók már létezik"
    }

    
}
