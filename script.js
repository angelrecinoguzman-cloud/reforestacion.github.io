const sections = document.querySelectorAll('section');
const images = document.querySelectorAll('.media img');
const rows = document.querySelectorAll('tbody tr');

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  sections.forEach(section => {
    const position = section.getBoundingClientRect().top;
    if (position < windowHeight - 100) {
      section.classList.add('visible');
    }
  });

  images.forEach(img => {
    const position = img.getBoundingClientRect().top;
    if (position < windowHeight - 100) {
      img.classList.add('visible');
    }
  });

  rows.forEach((row, index) => {
    const position = row.getBoundingClientRect().top;
    if (position < windowHeight - 50) {
      setTimeout(() => {
        row.classList.add('visible');
      }, index * 150); // retraso progresivo
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
const canvas = document.getElementById('forest');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Tree {
  constructor(x, y, size, swaySpeed) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.swaySpeed = swaySpeed;
    this.angle = 0;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(Math.sin(this.angle) * 0.05);

    // copa del pino (triángulo verde)
    ctx.fillStyle = "#2f855a";
    ctx.beginPath();
    ctx.moveTo(0, -this.size);
    ctx.lineTo(-this.size / 2, 0);
    ctx.lineTo(this.size / 2, 0);
    ctx.closePath();
    ctx.fill();

    // tronco
    ctx.fillStyle = "#8b5a2b";
    ctx.fillRect(-this.size / 10, 0, this.size / 5, this.size / 3);

    ctx.restore();
  }

  update() {
    this.angle += this.swaySpeed;
    this.draw();
  }
}

// Generar bosque
let trees = [];
for (let i = 0; i < 30; i++) {
  let x = Math.random() * canvas.width;
  let y = canvas.height - (Math.random() * 100 + 50);
  let size = Math.random() * 40 + 30;
  let swaySpeed = Math.random() * 0.02 + 0.01;
  trees.push(new Tree(x, y, size, swaySpeed));
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // cielo degradado
  let gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#cceeff");
  gradient.addColorStop(1, "#e6f7f1");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // dibujar árboles
  trees.forEach(tree => tree.update());

  requestAnimationFrame(animate);
}

animate();

// Ajustar tamaño al cambiar ventana
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
