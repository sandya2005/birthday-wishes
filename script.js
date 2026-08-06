function showWish(){

    const wishes=[
        "🎂 May your life be filled with joy!",
        "🎉 Wishing you unlimited happiness!",
        "🎁 Every dream of yours come true!",
        "💖 Stay blessed and keep smiling!",
        "🌸 Have the most wonderful birthday!",
        "✨ May success always follow you!"
    ];

    const random=Math.floor(Math.random()*wishes.length);

    document.getElementById("wishBox").innerHTML=wishes[random];
}

// Create Confetti

const confetti=document.querySelector(".confetti");

for(let i=0;i<150;i++){

    const piece=document.createElement("span");

    piece.style.left=Math.random()*100+"%";

    piece.style.animationDuration=(Math.random()*4+3)+"s";

    piece.style.animationDelay=Math.random()*5+"s";

    piece.style.background=
    `hsl(${Math.random()*360},100%,50%)`;

    piece.style.width=Math.random()*8+5+"px";

    piece.style.height=Math.random()*18+10+"px";

    confetti.appendChild(piece);
}