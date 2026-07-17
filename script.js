const letter = document.getElementById("letter");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const particles = [];

let opened = false;
let animationStarted = false;
let time = 0;

function heartPoint(t){

    return{

        x:16*Math.pow(Math.sin(t),3),

        y:13*Math.cos(t)
        -5*Math.cos(2*t)
        -2*Math.cos(3*t)
        -Math.cos(4*t)

    };

}

for(let i=0;i<6000;i++){

    const a=Math.random()*Math.PI*2;

    const h=heartPoint(a);

    particles.push({

        tx:h.x*18,

        ty:-h.y*18,

        x:(Math.random()-0.5)*canvas.width*2,

        y:(Math.random()-0.5)*canvas.height*2,

        vx:0,

        vy:0,

        size:Math.random()*1.8+0.4,

        alpha:Math.random()*0.6+0.4

    });

}

letter.addEventListener("click",()=>{

    if(opened) return;

    opened=true;

    letter.classList.add("open");

    setTimeout(()=>{

        letter.style.display="none";

        animationStarted=true;

    },1000);

});function animate(){

    requestAnimationFrame(animate);

    if(!animationStarted){

        ctx.clearRect(0,0,canvas.width,canvas.height);
        return;

    }

    time += 0.03;

    ctx.fillStyle = "rgba(7,7,7,0.12)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    const pulse = 1 + Math.sin(time*2)*0.03;

    ctx.save();

    ctx.translate(canvas.width/2, canvas.height/2);

    ctx.scale(pulse,pulse);

    for(const p of particles){

        const dx = p.tx - p.x;
        const dy = p.ty - p.y;

        p.vx += dx * 0.002;
        p.vy += dy * 0.002;

        p.vx *= 0.92;
        p.vy *= 0.92;

        p.x += p.vx;
        p.y += p.vy;

        const floatX = Math.sin(time*2 + p.tx)*0.35;
        const floatY = Math.cos(time*2 + p.ty)*0.35;

        ctx.beginPath();

        ctx.fillStyle = `rgba(255,185,215,${p.alpha})`;

        ctx.arc(
            p.x + floatX,
            p.y + floatY,
            p.size,
            0,
            Math.PI*2
        );

        ctx.fill();

    }

    ctx.restore();

}const stars = [];

for(let i = 0; i < 180; i++){

    stars.push({

        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,

        r: Math.random() * 1.8,

        a: Math.random(),

        s: Math.random() * 0.02 + 0.005

    });

}

function drawStars(){

    for(const star of stars){

        star.a += star.s;

        if(star.a > 1 || star.a < 0){

            star.s *= -1;

        }

        ctx.beginPath();

        ctx.fillStyle = `rgba(255,255,255,${star.a})`;

        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);

        ctx.fill();

    }

}

const oldAnimate = animate;

animate = function(){

    requestAnimationFrame(animate);

    if(!animationStarted){

        ctx.clearRect(0,0,canvas.width,canvas.height);

        drawStars();

        return;

    }

    time += 0.03;

    ctx.fillStyle = "rgba(7,7,7,0.12)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    drawStars();

    const pulse = 1 + Math.sin(time*2)*0.03;

    ctx.save();

    ctx.translate(canvas.width/2,canvas.height/2);

    ctx.scale(pulse,pulse);

    for(const p of particles){

        const dx = p.tx-p.x;
        const dy = p.ty-p.y;

        p.vx += dx*0.002;
        p.vy += dy*0.002;

        p.vx *= 0.92;
        p.vy *= 0.92;

        p.x += p.vx;
        p.y += p.vy;

        const fx = Math.sin(time*2+p.tx)*0.4;
        const fy = Math.cos(time*2+p.ty)*0.4;

        ctx.beginPath();

        ctx.fillStyle=`rgba(255,180,215,${p.alpha})`;

        ctx.arc(
            p.x+fx,
            p.y+fy,
            p.size,
            0,
            Math.PI*2
        );

        ctx.fill();

    }

    ctx.restore();

}

animate();