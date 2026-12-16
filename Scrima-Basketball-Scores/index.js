let homeScore = document.getElementById("homescore-el")
let guestScore = document.getElementById("guestscore-el")

hScore = 0
gScore = 0

function addOneHome(){
    hScore += 1
    homeScore.textContent = hScore
}

function addTwoHome(){
    hScore += 2
    homeScore.textContent = hScore
}

function addThreeHome(){
    hScore += 3
    homeScore.textContent = hScore
}

function homeReset(){
    hScore = 0
    homeScore.textContent = hScore
}

function addOneGuest(){
    gScore += 1
    guestScore.textContent = gScore
}

function addTwoGuest(){
    gScore += 2
    guestScore.textContent = gScore
}

function addThreeGuest(){
    gScore += 3
    guestScore.textContent = gScore
}

function guestReset(){
    gScore = 0
    guestScore.textContent = gScore
}