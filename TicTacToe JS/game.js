let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
//after creating msg-container
let newGamebtn=document.querySelector("#newgame");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
//<--logic starts here-->
let turnX=true;//playerO
const win_patterns=[
    [0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],
    [2,4,6],[3,4,6],[3,4,5],[6,7,8]
];
const resetgame=()=>{
    turnX=true;
    enabledboxes();
    msgContainer.classList.add("msg-container");//for hiding winner content
}
//to make some actions on buttonclick we add event listeners.
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnX==true){
            box.innerText="X";
            turnX=false;
        }else{
            box.innerText="O";
            turnX=true;
        }
        box.disabled=true;
        checkWinner();//function for winning cases testing
    });
});
const disabledboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enabledboxes=()=>{//function for reset button
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showWinner=(winner)=>{//for winner on top of screen
    msg.innerText=("Congratulations the Winner is "+winner);
    msgContainer.classList.remove("msg-container");//to remove hide on msg-container,hidden winner text
    disabledboxes();//calling disabled button function so that no other inputs get accepted
}
const checkWinner=()=>{
    let isWinner=false;
    for(let pattern of win_patterns){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val!=""&&pos2val!=""&&pos3val!=""){//!=empty
           if(pos1val==pos2val&&pos2val==pos3val){
            console.log("winner is:",pos1val);
            showWinner(pos1val);//created to show winner on top of screen
            isWinner=true;
            break;
           }
        }
    }
    //for draw case
        if(!isWinner){
            let allfilled=true;
            for(let box of boxes){
                if(box.innerText===""){
                    allfilled=false;
                    break;

                }
            }
            if(allfilled){
                msg.innerText="Its a draw";
                console.log("draw");
                msgContainer.classList.remove("msg-container")
            }
           }
}

newGamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
