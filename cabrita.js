const btn = document.getElementById("openBtn");
const content = document.getElementById("content");
const explosion = document.getElementById("explosion");
const typedText = document.getElementById("typedText");
const sound = document.getElementById("sound");

const message = "Gracias por cada risa, cada consejo y cada momento compartido. Que este nuevo año de vida venga lleno de metas cumplidas, sueños grandes y mucha felicidad 😊. Te mereces todo lo mejor hoy y siempre!!!......🫶 Que nunca te falte salud, amor y motivos para sonreír. Sigue siendo esa persona increíble que ilumina los días de quienes te rodean. ¡Feliz cumpleaños!";

btn.addEventListener("click", (e)=>{
    explosion.style.left = e.clientX - 100 + "px";
    explosion.style.top = e.clientY - 100 + "px";
    explosion.classList.add("explode");

    sound.play();

    setTimeout(()=>{
        btn.style.display="none";
        content.classList.remove("hidden");
        startTyping();
        startConfetti();
    },400);
});

/* EFECTO MAQUINA DE ESCRIBIR */
let i=0;
function startTyping(){
    if(i < message.length){
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(startTyping,40);
    }
}

/* PARTÍCULAS FLOTANTES */
const particlesCanvas=document.getElementById("particles");
const pctx=particlesCanvas.getContext("2d");
particlesCanvas.width=window.innerWidth;
particlesCanvas.height=window.innerHeight;

let particles=[];
for(let i=0;i<80;i++){
    particles.push({
        x:Math.random()*particlesCanvas.width,
        y:Math.random()*particlesCanvas.height,
        size:Math.random()*2+1,
        speed:Math.random()*0.5+0.2
    });
}

function animateParticles(){
    pctx.clearRect(0,0,particlesCanvas.width,particlesCanvas.height);
    pctx.fillStyle="rgba(0,234,255,0.6)";
    particles.forEach(p=>{
        pctx.beginPath();
        pctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        pctx.fill();
        p.y-=p.speed;
        if(p.y<0){
            p.y=particlesCanvas.height;
            p.x=Math.random()*particlesCanvas.width;
        }
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

/* CONFETI */
const canvas=document.getElementById("confetti");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let pieces=[];
function randomColor(){
    const colors=["#00eaff","#ffd700","#ffffff","#ff4d4d","#7b68ee"];
    return colors[Math.floor(Math.random()*colors.length)];
}

for(let i=0;i<200;i++){
    pieces.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        size:Math.random()*6+3,
        speed:Math.random()*3+2,
        color:randomColor()
    });
}

function startConfetti(){
    function update(){
        ctx.clearRect(0,0,canvas.width,canvas.height);
        pieces.forEach(p=>{
            ctx.fillStyle=p.color;
            ctx.fillRect(p.x,p.y,p.size,p.size);
            p.y+=p.speed;
            if(p.y>canvas.height){
                p.y=0;
                p.x=Math.random()*canvas.width;
            }
        });
        requestAnimationFrame(update);
    }
    update();
}