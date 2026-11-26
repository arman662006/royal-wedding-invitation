import * as THREE from 'three';

// =====================================
// 1. THREE.JS SCENE
// =====================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2b0508);

const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(0, 5, 15);
camera.lookAt(0, 2, 0);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x2b0508);

renderer.domElement.style.position = 'fixed';
renderer.domElement.style.top = '0';
renderer.domElement.style.left = '0';
renderer.domElement.style.width = '100%';
renderer.domElement.style.height = '100%';
renderer.domElement.style.zIndex = '0';
renderer.domElement.style.pointerEvents = 'none';

document.body.appendChild(renderer.domElement);

// =====================================
// 2. LIGHTING
// =====================================

scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const light = new THREE.PointLight(0xffcc66, 150);
light.position.set(0, 8, 6);
scene.add(light);

// =====================================
// 3. MATERIALS
// =====================================

const gold = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.8,
    roughness: 0.25
});

const red = new THREE.MeshStandardMaterial({
    color: 0x650b12,
    roughness: 0.7
});

// =====================================
// 4. BOX FUNCTION
// =====================================

function box(w, h, d, x, y, z, material) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        material
    );

    mesh.position.set(x, y, z);
    scene.add(mesh);

    return mesh;
}

// =====================================
// 5. ROYAL PALACE
// =====================================

box(10, 0.5, 3, 0, 0, 0, gold);
box(9, 3, 1, 0, 1.75, 0, red);
box(10, 0.2, 1.3, 0, 3.35, 0, gold);

// =====================================
// 6. GOLDEN PILLARS
// =====================================

function pillar(x, z) {
    const p = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.18, 3, 16),
        gold
    );

    p.position.set(x, 1.8, z);
    scene.add(p);
}

[-4, -2, 2, 4].forEach(x => pillar(x, 0.7));

// =====================================
// 7. PALACE DOMES
// =====================================

function dome(x, height) {
    const domeMesh = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.8, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2
        ),
        gold
    );

    domeMesh.scale.set(1, height, 1);
    domeMesh.position.set(x, 3.5, 0);
    scene.add(domeMesh);

    const top = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, 0.6, 16),
        gold
    );

    top.position.set(x, 3.5 + height + 0.25, 0);
    scene.add(top);
}

dome(-3, 1.1);
dome(0, 1.5);
dome(3, 1.1);

// =====================================
// 8. ROYAL ENTRANCE
// =====================================

box(2, 2.5, 0.2, 0, 1.6, 0.65, gold);
box(1.5, 2.2, 0.25, 0, 1.5, 0.8, red);

// =====================================
// 9. GOLDEN PARTICLES
// =====================================

const particles = new THREE.Group();

for (let i = 0; i < 100; i++) {
    const particle = new THREE.Mesh(
        new THREE.SphereGeometry(0.025, 8, 8),
        new THREE.MeshBasicMaterial({
            color: 0xffd76a
        })
    );

    particle.position.set(
        (Math.random() - 0.5) * 12,
        Math.random() * 8,
        (Math.random() - 0.5) * 5
    );

    particles.add(particle);
}

scene.add(particles);

// =====================================
// 10. FALLING ROSE PETALS
// =====================================

const rosePetals = new THREE.Group();

const petalMaterial = new THREE.MeshStandardMaterial({
    color: 0xb00020,
    roughness: 0.4,
    side: THREE.DoubleSide
});

const petals = [];

for (let i = 0; i < 60; i++) {
    const geometry = new THREE.SphereGeometry(0.12, 12, 8);
    geometry.scale(1.3, 0.45, 0.15);

    const petal = new THREE.Mesh(
        geometry,
        petalMaterial
    );

    petal.position.set(
        (Math.random() - 0.5) * 12,
        Math.random() * 10,
        (Math.random() - 0.5) * 5
    );

    petal.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
    );

    petals.push(petal);
    rosePetals.add(petal);
}

scene.add(rosePetals);

// =====================================
// 11. ROYAL WEDDING RINGS
// =====================================



// =====================================
// 12. DIAMOND SPARKLE
// =====================================



// =====================================
// 13. GOLDEN FIREWORKS
// =====================================

const fireworks = new THREE.Group();
const fireworkParticles = [];

const fireworkColors = [
    0xffd700,
    0xffaa00,
    0xffee88,
    0xffffff
];

for (let i = 0; i < 100; i++) {
    const particle = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 8, 8),
        new THREE.MeshBasicMaterial({
            color: fireworkColors[
                Math.floor(Math.random() * fireworkColors.length)
            ]
        })
    );

    particle.position.set(0, -100, 0);

    particle.userData.velocity = new THREE.Vector3();

    fireworkParticles.push(particle);
    fireworks.add(particle);
}

scene.add(fireworks);

function launchFireworks() {
    const centerX = (Math.random() - 0.5) * 8;
    const centerY = 3 + Math.random() * 4;

    fireworkParticles.forEach(particle => {
        particle.position.set(centerX, centerY, 0);

        particle.userData.velocity.set(
            (Math.random() - 0.5) * 0.12,
            (Math.random() - 0.5) * 0.12,
            (Math.random() - 0.5) * 0.12
        );
    });
}

let fireworkTimer = 0;

// =====================================
// 14. MAIN ANIMATION
// =====================================

function animate() {
    requestAnimationFrame(animate);

    // Golden particles
    particles.rotation.y += 0.001;

    // Rose petals
    petals.forEach(petal => {
        petal.position.y -= 0.025;
        petal.rotation.x += 0.01;
        petal.rotation.z += 0.015;

        if (petal.position.y < -1) {
            petal.position.y = 8;
            petal.position.x = (Math.random() - 0.5) * 12;
        }
    });

    

    // Fireworks
    fireworkTimer++;

    if (fireworkTimer > 100) {
        launchFireworks();
        fireworkTimer = 0;
    }

    fireworkParticles.forEach(particle => {
        particle.position.add(particle.userData.velocity);
        particle.userData.velocity.y -= 0.001;
    });

    renderer.render(scene, camera);
}

animate();

// =====================================
// 15. WINDOW RESIZE
// =====================================

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );
});

// =====================================
// 16. ENVELOPE AND WEDDING MUSIC
// =====================================

const openBtn = document.getElementById('openBtn');
const envelopeScreen = document.getElementById('envelopeScreen');
const invitationScreen = document.getElementById('invitationScreen');
const bgMusic = document.getElementById('bgMusic');

if (openBtn && envelopeScreen && invitationScreen) {
    openBtn.addEventListener('click', () => {
        // Golden glow effect
renderer.domElement.style.transition = 'filter 1s ease';
renderer.domElement.style.filter = 'brightness(1.8) sepia(0.3)';

setTimeout(() => {
    renderer.domElement.style.filter = 'brightness(1) sepia(0)';
}, 1500);

// Royal Golden Light Burst
const lightBurst = document.createElement('div');

lightBurst.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 9999;
    pointer-events: none;
    opacity: 0;
    transform: scale(0.1);
    background: radial-gradient(
        circle at center,
        rgba(255,255,220,0.95) 0%,
        rgba(255,215,0,0.65) 15%,
        rgba(255,180,0,0.25) 40%,
        transparent 70%
    );
    transition: transform 1.2s ease-out, opacity 1.2s ease-out;
`;

document.body.appendChild(lightBurst);

requestAnimationFrame(() => {
    lightBurst.style.opacity = '1';
    lightBurst.style.transform = 'scale(1.8)';
});

setTimeout(() => {
    lightBurst.remove();
}, 1400);

// Royal Golden Particle Shower
const particleShower = document.createElement('div');

particleShower.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 9998;
    pointer-events: none;
    overflow: hidden;
`;

document.body.appendChild(particleShower);

for (let i = 0; i < 90; i++) {
    const particle = document.createElement('div');

    const size = Math.random() * 5 + 2;

    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${Math.random() * 100}%;
        top: -10px;
        border-radius: 50%;
        background: #ffd700;
        box-shadow: 0 0 10px #ffd700;
        opacity: ${Math.random() * 0.8 + 0.2};
        animation: goldenFall ${2 + Math.random() * 3}s linear forwards;
    `;

    particleShower.appendChild(particle);
}

setTimeout(() => {
    particleShower.remove();
}, 5500);

        if (bgMusic) {
            bgMusic.volume = 0.7;

            bgMusic.play().catch(error => {
                console.error('Music error:', error);
            });
        }

        envelopeScreen.classList.add('opening');

        setTimeout(() => {
            envelopeScreen.style.display = 'none';
            invitationScreen.style.display = 'flex';
        }, 1200);
    });
} else {
    console.error('Envelope or invitation HTML element not found!');
}

// =====================================
// 17. LIVE WEDDING COUNTDOWN
// =====================================

function updateCountdown() {
    const weddingDate = new Date(
        'December 17, 2026 17:00:00'
    ).getTime();

    const now = Date.now();
    const distance = weddingDate - now;

    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        return;
    }

    if (distance <= 0) {
        daysElement.textContent = '00';
        hoursElement.textContent = '00';
        minutesElement.textContent = '00';
        secondsElement.textContent = '00';
        return;
    }

    daysElement.textContent = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    hoursElement.textContent = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    minutesElement.textContent = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    secondsElement.textContent = Math.floor(
        (distance / 1000) % 60
    );
}

updateCountdown();
setInterval(updateCountdown, 1000);