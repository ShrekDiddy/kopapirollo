let userPoint = 0
let computerPoint = 0

function jatek(userChoice){
    let valasztasok = ["ko","papir","ollo"]
    let random = Math.floor(Math.random() * 3)

    document.getElementById(`ko`).style.borderWidth = "0px"
    document.getElementById(`papir`).style.borderWidth = "0px"
    document.getElementById(`ollo`).style.borderWidth = "0px"

    if(userChoice == "ko")
    {
        document.getElementById(`ko`).style.borderWidth = "5px"
    }
    if(userChoice == "papir")
    {
        document.getElementById(`papir`).style.borderWidth = "5px"
    }
    if(userChoice == "ollo")
    {
        document.getElementById(`ollo`).style.borderWidth = "5px"
    }

    let computerChoice = valasztasok[random]
    document.getElementById("gepValasztott").src = `img/${computerChoice}.png`
    console.log(computerChoice)

    if(userChoice == "ko" && computerChoice == "papir"
        || userChoice == "papir" && computerChoice == "ollo"
        || userChoice == "ollo" && computerChoice == "ko")
    {
        computerPoint++
        console.log(userPoint, computerPoint)
        document.getElementById("computerPont").innerHTML = computerPoint
        document.getElementById("eredmeny").innerHTML = "Eredmény: A gép nyert"
    }
    else if(userChoice == "ko" && computerChoice == "ollo"
        || userChoice == "papir" && computerChoice == "ko"
        || userChoice == "ollo" && computerChoice == "papir")
    {
        userPoint++
        console.log(userPoint, computerPoint)
        document.getElementById("userPont").innerHTML = userPoint
        document.getElementById("eredmeny").innerHTML = "Eredmény: Te nyertél"
    }
    else
    {
        console.log("Döntetlen")
        document.getElementById("eredmeny").innerHTML = "Eredmény: Döntetlen"
    }

    if(userPoint == 10 || computerPoint == 10)
    {
        if(userPoint == 10)
        {
            document.getElementById("eredmeny").innerHTML = "Végeredmény: Te nyertél"
        }
        else
        {
            document.getElementById("eredmeny").innerHTML = "Végeredmény: A gép nyert"
        }
        document.getElementById("ko").onclick = null
        document.getElementById("papir").onclick = null
        document.getElementById("ollo").onclick = null

        document.getElementById("ujrainditas").style.opacity = "100%";
    }
}
function restart()
{
    userPoint = 0
    computerPoint = 0
    document.getElementById("userPont").innerHTML = userPoint
    document.getElementById("computerPont").innerHTML = computerPoint

    document.getElementById("ujrainditas").onclick = null
    document.getElementById("ko").onclick = jatek()
    
}