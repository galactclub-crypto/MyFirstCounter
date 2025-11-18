let numbertext = document.getElementById("number")
let countHistory = document.getElementById("count-history")

count = 0
function action1(){
    count ++
    numbertext.innerText = count
}

function action2(){
    count --
    numbertext.innerText = count
}

function saveNumber() {
    countHistory.textContent += count + " - "
    count = 0 
    numbertext.textContent = count
}

