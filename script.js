const starsContainer = document.getElementById("stars");

for(let i = 0; i < 150; i++){

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random()*100 + "%";

    star.style.top = Math.random()*100 + "%";

    star.style.animationDelay = Math.random()*3 + "s";

    starsContainer.appendChild(star);
}
for(let i=0;i<20;i++){

    const petal = document.createElement("div");

    petal.classList.add("petal");

    petal.innerHTML = "🌸";

    petal.style.left = Math.random()*100 + "%";

    petal.style.animationDuration =
        8 + Math.random()*10 + "s";

    petal.style.animationDelay =
        Math.random()*5 + "s";

    document.body.appendChild(petal);
}
const text = "Hey Disha ❤️";

const typingElement =
document.getElementById("typing");

let index = 0;

function typeWriter(){

    if(index < text.length){

        typingElement.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,120);
    }
}

typeWriter();
const startBtn =
document.getElementById("startBtn");

const music =
document.getElementById("bgMusic");

music.volume = 1.00;

startBtn.addEventListener("click", () => {

    music.play();

    document
    .getElementById("love-things")
    .scrollIntoView({
        behavior:"smooth"
    });

});
const observer =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");
        }

    });

});

const hiddenElements =
document.querySelectorAll(".hidden");

hiddenElements.forEach((el)=>{

    observer.observe(el);

});
const storyLines = [

"There was a time when I genuinely thought our story had ended.",

"Days became weeks. Weeks became months.",

"And slowly I accepted that maybe we'd never really talk again.",

"Life moved on...",

"But somehow, you never completely left my mind.",

"Every time Darkhaast played, somehow my mind found its way back to you.",

"A random thought would remind me of you.",

"A moment I wished I could share with you.",

"Then after all those months...",

"We found our way back.",

"And strangely, it never felt awkward.",

"It felt familiar.",

"Like opening a favorite book and realizing you still remember every page.",

"The conversations returned.",

"The laughs returned.",

"The excitement returned.",

"And before I knew it...",

"You became the person I looked forward to talking to every day.",

"I never expected us to meet again.",

"But I'm grateful that we did. ❤️"

];
const storySection =
document.getElementById("story");

const storyText =
document.getElementById("story-text");

const storyBtn =
document.getElementById("storyBtn");

let storyPlayed = false;

function playStory(){

    if(storyPlayed) return;

    storyPlayed = true;

    let i = 0;

    function showLine(){

        if(i < storyLines.length){

            const p =
            document.createElement("p");

            p.textContent =
            storyLines[i];

            p.style.opacity = "0";

            storyText.appendChild(p);

            setTimeout(()=>{
                p.style.transition =
                "1s";
                p.style.opacity = "1";
            },100);

            i++;

            setTimeout(showLine,1800);

        }else{

            storyBtn.style.display =
            "inline-block";
        }
    }

    showLine();
}
const storyObserver =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            playStory();
        }

    });

});

storyObserver.observe(storySection);
const flower =
document.getElementById("flower");

const flowerMessage =
document.getElementById("flower-message");

flower.addEventListener("click",()=>{

    flower.style.transform =
    "scale(1.5) rotate(15deg)";

    flowerMessage.classList.add("show");

});
const proposalText =
`Disha,

Somewhere between losing touch and finding each other again...

I fell in love with you.

Will you go on a date with me? ❤️`;

const proposalTitle =
document.getElementById("proposal-title");

let proposalStarted = false;

function startProposal(){

    if(proposalStarted) return;

    proposalStarted = true;

    let i = 0;

    function type(){

        if(i < proposalText.length){

            proposalTitle.innerHTML +=
            proposalText.charAt(i);

            i++;

            setTimeout(type,60);
        }
    }

    type();
}
const proposalObserver =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            startProposal();
        }

    });

});

proposalObserver.observe(
document.getElementById("proposal")
);
const yesBtn =
document.getElementById("yesBtn");
const noBtn =
document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{

    const x =
    Math.random() * 500 - 250;

    const y =
    Math.random() * 300 - 150;

    noBtn.style.transform =
    `translate(${x}px,${y}px)`;
});
yesBtn.addEventListener("click",()=>{

    celebration.style.display="flex";

    celebration.scrollIntoView({
        behavior:"smooth"
    });

    launchHearts();

    startFireworks();

});


function launchHearts(){

    for(let i=0;i<50;i++){

        const heart =
        document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "❤️";

        heart.style.left =
        Math.random()*100 + "vw";

        heart.style.top =
        Math.random()*100 + "vh";

        heart.style.animationDuration =
        4 + Math.random()*4 + "s";

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },5000);
    }
}
const container =
document.getElementById("celebration");

console.log("Celebration:", container);
console.log("Fireworks:", Fireworks);

let fireworksStarted = false;

console.log(Fireworks)
function startFireworks(){

    if(fireworksStarted) return;

    fireworksStarted = true;

    const container =
    document.getElementById("fireworks-container");

    const fireworks =
    new Fireworks.default(container,{
        autoresize:true,
        opacity:0.5,

        acceleration:1.05,

        friction:0.97,

        gravity:1.5,

        particles:120,

        explosion:8,

        intensity:30
    });

    fireworks.start();

    console.log("Fireworks Started");
}
