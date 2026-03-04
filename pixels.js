const bg = document.getElementById("background");

let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let pixels = [];

document.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});


 
let t = 0;

function animateBackground() {
  t += 0.01;

  const x = 50 + Math.sin(t) * 30;
  const y = 50 + Math.cos(t * 0.7) * 30;

  bg.style.background = `radial-gradient(circle at ${x}% ${y}%, #373837 0%, #000 70%)`;

  requestAnimationFrame(animateBackground);
}

animateBackground();



function getRandomGray() {
  const v = Math.floor(Math.random() *75) * 180;
  return `rgb(${v},${v},${v})`;
}
const MAX_PIXELS = 1000;

function createPixel() {

  if (pixels.length > MAX_PIXELS) return;

  const el = document.createElement("div");
  el.className = "pixel";

  const size = Math.random() * 7 + 6;

  el.style.width = size + "px";
  el.style.height = size + "px";
  el.style.background = getRandomGray();

  document.body.appendChild(el);

  pixels.push({
    el,
    x: Math.random() * window.innerWidth,
    y: -20,
    vx: 0,
    vy: Math.random() * 3 + 3,
    size
  });
}
setInterval(createPixel, 10);

function animatePixels() {
  for (let i = pixels.length - 1; i >= 0; i--) {
    const p = pixels[i];

    // Gravidade
    p.vy += 0.12;

    // Distância ao cursor
    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    const radius = 120;

    if (dist < radius) {
      const force = (radius - dist) / radius;
      const angle = Math.atan2(dy, dx);

      p.vx += Math.cos(angle) * force * 3;
      p.vy += Math.sin(angle) * force * 3;
    }

    // Atualizar posição
    p.x += p.vx;
    p.y += p.vy;

    // Fricção
    p.vx *= 0.98;
    p.vy *= 0.98;

    p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;

    // Remover se sair do ecrã
    if (p.y > window.innerHeight + 50) {
      p.el.remove();
      pixels.splice(i, 1);
    }
  }

  requestAnimationFrame(animatePixels);
}

animatePixels();