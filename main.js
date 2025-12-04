// Basic Three.js Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ alpha:true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// Particles
const particleCount = 1000;
const geometry = new THREE.BufferGeometry();
const vertices = [];
for(let i=0;i<particleCount;i++){
  vertices.push((Math.random()-0.5)*20);
  vertices.push((Math.random()-0.5)*20);
  vertices.push((Math.random()-0.5)*20);
}
geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices,3));
const material = new THREE.PointsMaterial({ color:0xffffff, size:0.1 });
const particles = new THREE.Points(geometry, material);
scene.add(particles);

camera.position.z=5;

// Animation
function animate(){
  requestAnimationFrame(animate);
  particles.rotation.x += 0.001;
  particles.rotation.y += 0.002;
  renderer.render(scene, camera);
}
animate();

// Parallax scrolling
window.addEventListener('scroll', ()=>{
  document.querySelectorAll('[data-parallax]').forEach(el=>{
    const offset = window.scrollY * 0.3;
    el.style.transform = `translateY(${offset}px)`;
  });
});
