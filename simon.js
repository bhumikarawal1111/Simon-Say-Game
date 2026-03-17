let gameSeq = [];
let userSeq = [];

let btns=["green","pink","red","yellow"];

let started=false;
let level = 0;
let game=0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(!started){
        console.log("game started");
        started=true;

        levelUp();
    }
});

function userFlash(btn){
    btn.classList.add("userflash");

    setTimeout(function(){
        btn.classList.remove("userflash");
    }, 250);
}

function gameFlash(btn){
    btn.classList.add("gameflash");

    setTimeout(function(){
        btn.classList.remove("gameflash");
    }, 250);
}

function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    
    //random btn choose //random array bnaya uper of color class names
    let randIdx = Math.floor(Math.random()*4); //0 to 3
    let randClr = btns[randIdx]; //class leli colors ki
    let randBtn = document.querySelector(`.${randClr}`); //btn access kiya class name se

    gameSeq.push(randClr);
    console.log(gameSeq);
    
    // console.log("randidx=",randIdx);
    // console.log("randclass=",randClass);
    // console.log("randbtn=",randBtn);
    gameFlash(randBtn); //btn ko flash krvaya
}

//step 3 button event event listeners

//check ans //matching sequences
function checkAns(idx){
    //curr level= size of seq of game and user too
    //let idx=level-1;//fix index

    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
        //console.log("same value");
    }else{
        h2.innerHTML=`Game Over! Your Score was <b>${level}</b><br>Press any key to start the game.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor="white";
        },250);
        game++;
        reset();
    }

}
//user press
function btnPress(){
    let btn = this;
    userFlash(btn);
    
    userClr = btn.getAttribute("id");
    userSeq.push(userClr);

    checkAns(userSeq.length-1); //last btn

}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

let ul=document.querySelector("ul");
function reset(){
    //console.log(level);
    let li=document.createElement("li");
    li.innerHTML=`<b>Game ${game}</b> = Score ${level}`;
    ul.appendChild(li);
 
    gameSeq = [];
    userSeq = [];

    started = false;
    level = 0;
}