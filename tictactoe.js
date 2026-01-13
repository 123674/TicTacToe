let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turn0 = true;
let nofturn = 0;
let winneme = 0;
const resetGame = () => {
    turn0 = true;
    nofturn = 0;
    enableBoxes();
    winneme = 0;
    msgContainer.classList.add("hide");
};

const winPatter = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerText = '';
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congrats ! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
}

const checkWinner = () => {
    for(let pattern of winPatter){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val === pos2Val &&  pos2Val === pos3Val && pos1Val !='')
        {
            console.log("Winner",pos1Val);
            disableBoxes();
            showWinner(pos1Val);
            winneme = 1;
        }
        
    }
}

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        console.log("box was clicked");
        if(turn0){
            box.innerText="O";
            turn0 = false;
        } else{
            box.innerText="X";
            turn0 = true;
        }
        box.disabled = true;
        nofturn++;
        checkWinner();
        if(nofturn===9 && !winneme){
            msg.innerText = `The Game is a Draw`;
            msgContainer.classList.remove("hide");
        }

    });
});

newGamebtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);