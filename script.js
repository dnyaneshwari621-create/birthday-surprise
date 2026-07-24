// ================= HACKER LOADING =================

const lines = [
"> Initializing Secure Connection...",
"> Connecting to Private Server...",
"> Verifying User Identity...",
"> Identity Found ✔",
"> Searching Personal Database...",
"> Loading Hidden Memories...",
"> Decrypting Secret Files...",
"",
"> WARNING!",
"> Unauthorized Access Detected",
"",
"> Wait...",
"> Device Owner Identified...",
"",
"> MR. IITIAN ❤️",
"",
"> Scanning Personality...",
"✔ Loyal Friend",
"✔ Funny",
"✔ Intelligent",
"✔ Trustworthy",
"",
"> Calculating Friendship Score...",
"████████████████████ 100%",
"",
"> Friendship Level : 999999999/100 ❤️",
"",
"> ACCESS GRANTED ✔",
"",
"> Secret Birthday File Unlocked..."
];

let line = 0;
let progress = 0;

function startHack(){

const typing = document.getElementById("typing");
const bar = document.getElementById("progressBar");

typing.innerHTML="";

let interval = setInterval(()=>{

if(line<lines.length){

typing.innerHTML += lines[line] + "\n";

typing.scrollTop = typing.scrollHeight;

line++;

progress += 4;

if(progress>100) progress=100;

bar.style.width = progress+"%";

}

else{

clearInterval(interval);

setTimeout(()=>{

document.getElementById("loading").style.display="none";

document.getElementById("mainContent").style.display="flex";

},1500);

}

},700);

}

// ================= OPEN GIFT =================

function openGift(){

const gift=document.getElementById("giftSection");

gift.style.display="none";

document.getElementById("cakeSection").style.display="flex";

let music=document.getElementById("bgMusic");

if(music){

music.play().catch(()=>{});

}

}

// ================= CELEBRATE =================

function celebrate(){

document.getElementById("finalMessage").style.display="block";

launchConfetti();

}
// ================= CONFETTI =================

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

let particles = [];

function launchConfetti() {

    particles = [];

    for (let i = 0; i < 250; i++) {

        particles.push({

            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,

            r: Math.random() * 6 + 2,

            dx: Math.random() * 6 - 3,
            dy: Math.random() * 6 + 2,

            color: `hsl(${Math.random()*360},100%,50%)`

        });

    }

    animateConfetti();

}

function animateConfetti(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        ctx.beginPath();

        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

        ctx.fillStyle=p.color;

        ctx.fill();

        p.x+=p.dx;

        p.y+=p.dy;

        if(p.y>canvas.height){

            p.y=0;

            p.x=Math.random()*canvas.width;

        }

        if(p.x<0) p.x=canvas.width;

        if(p.x>canvas.width) p.x=0;

    });

    requestAnimationFrame(animateConfetti);

}

// ================= FIREWORKS =================

function fireworks(){

    const fw=document.getElementById("fireworks");

    for(let i=0;i<30;i++){

        let star=document.createElement("div");

        star.style.position="absolute";

        star.style.left=Math.random()*100+"%";

        star.style.top=Math.random()*100+"%";

        star.style.width="8px";

        star.style.height="8px";

        star.style.borderRadius="50%";

        star.style.background=
        `hsl(${Math.random()*360},100%,50%)`;

        star.style.boxShadow="0 0 20px white";

        star.style.animation="explode 1s ease";

        fw.appendChild(star);

        setTimeout(()=>{

            star.remove();

        },1000);

    }

}

setInterval(fireworks,2000);
// ================= FLOATING HEARTS =================

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";
    heart.style.left=Math.random()*100+"vw";
    heart.style.bottom="-50px";
    heart.style.fontSize=(20+Math.random()*20)+"px";
    heart.style.pointerEvents="none";
    heart.style.zIndex="999";

    document.body.appendChild(heart);

    let pos=-50;

    const move=setInterval(()=>{

        pos+=3;

        heart.style.bottom=pos+"px";

        heart.style.left=
        (parseFloat(heart.style.left)+Math.sin(pos/40))+"px";

        if(pos>window.innerHeight){

            clearInterval(move);

            heart.remove();

        }

    },30);

}

setInterval(createHeart,1200);

// ================= GIFT OPEN ANIMATION =================

function openGift(){

    const lid=document.querySelector(".gift-lid");

    if(lid){

        lid.style.transform="rotate(-120deg)";

    }

    setTimeout(()=>{

        document.getElementById("giftSection").style.display="none";

        document.getElementById("cakeSection").style.display="flex";

        const music=document.getElementById("bgMusic");

        if(music){

            music.play().catch(()=>{});

        }

        launchConfetti();

        fireworks();

    },1200);

}

// ================= CELEBRATE =================

function celebrate(){

    document.getElementById("finalMessage").style.display="block";

    launchConfetti();

    fireworks();

}

// ================= TWINKLING STARS =================

function createStar(){

    const star=document.createElement("div");

    star.style.position="fixed";
    star.style.width="4px";
    star.style.height="4px";
    star.style.background="white";
    star.style.borderRadius="50%";
    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";
    star.style.boxShadow="0 0 10px white";
    star.style.opacity="1";
    star.style.zIndex="0";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2000);

}

setInterval(createStar,200);

// ================= END =================

console.log("🎉 Happy Birthday MR. IITIAN ❤️");