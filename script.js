let ans = document.querySelector("#ans")

let Operator;
let number;
function Num(num) {
    ans.value += num
    number = num
}
function Oper(Operation) {
    ans.value += Operation
    Operator = Operation
}
function Equal() {
    ans.value = eval(ans.value); 
}
function Del() {
    let val = ans.value;
    let Va = val.slice(1,val.length)
    ans.value = Va;
}
function Clr() {
    ans.value = "";
}
function Percent() {
    let perVal = eval(ans.value)/100;
    ans.value = perVal;
}

const numbersBtns = document.querySelectorAll("button");
numbersBtns.forEach(numberBtn => {
    numberBtn.addEventListener('mouseover', () => {
        setTimeout(function() {
            numberBtn.style.backgroundColor = "rgba(128, 128, 128, 0.966)"
        },10)
        setTimeout(() => {
            numberBtn.style.backgroundColor = ""
        },100)
    })
})
numbersBtns.forEach(numberBtn => {
    numberBtn.addEventListener('click', () => {
        setTimeout(function() {
            numberBtn.style.backgroundColor = "rgba(128, 128, 128, 0.966)"
        },10)
        setTimeout(() => {
            numberBtn.style.backgroundColor = ""
        },100)
    })
})

const dele = document.querySelector("#delete");
dele.addEventListener("mouseover", () => {
        tim = setTimeout(function() {
            dele.style.backgroundColor = "rgba(128, 128, 128, 0.966)"
        },10)
        setTimeout(() => {
            dele.style.backgroundColor = ""
        },100)
})
dele.addEventListener("click", () => {
        tim = setTimeout(function() {
            dele.style.backgroundColor = "rgba(128, 128, 128, 0.966)"
        },10)
        setTimeout(() => {
            dele.style.backgroundColor = ""
        },100)
})