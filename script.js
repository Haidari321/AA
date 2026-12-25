/* =========================================
   1. THREE.JS 3D INTERACTIVE BACKGROUND
========================================= */
const container = document.getElementById('canvas-3d-container');

if (container && typeof THREE !== 'undefined') {
    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 1. Create 3D Wireframe Geometric Core (Icosahedron)
    const geoCore = new THREE.IcosahedronGeometry(2.2, 1);
    const matCore = new THREE.MeshBasicMaterial({
        color: 0x00E5FF,
        wireframe: true,
        transparent: true,
        opacity: 0.25
    });
    const coreMesh = new THREE.Mesh(geoCore, matCore);
    coreMesh.position.set(2.5, 0, -2); // Positioned slightly to the right
    scene.add(coreMesh);

    // 2. Create Floating 3D Starfield / Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 900;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 18;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.035,
        color: 0x00E5FF,
        transparent: true,
        opacity: 0.75
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 5;

    // Mouse Movement Interaction
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) - 0.5;
        mouseY = (event.clientY / window.innerHeight) - 0.5;
    });

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);

        // Rotate central 3D shape
        coreMesh.rotation.x += 0.003;
        coreMesh.rotation.y += 0.005;

        // Subtle reaction to mouse movement
        particlesMesh.rotation.y += 0.001 + (mouseX * 0.02);
        particlesMesh.rotation.x += (mouseY * 0.02);

        coreMesh.position.x = 2.5 + (mouseX * 0.8);
        coreMesh.position.y = -(mouseY * 0.8);

        renderer.render(scene, camera);
    }
    animate();

    // Handle Window Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    /* =========================================
       2. NEON THEME COLOR SWITCHER
    ========================================= */
    const themeBtn = document.getElementById('theme-toggle');
    let currentTheme = 0;

    const themes = [
        { neon: '#00E5FF', hex3d: 0x00E5FF, purple: '#3B0A6B', glow: 'rgba(0, 229, 255, 0.4)' },     // Cyber Cyan
        { neon: '#FF2A85', hex3d: 0xFF2A85, purple: '#4A0033', glow: 'rgba(255, 42, 133, 0.4)' },   // Neon Crimson/Pink
        { neon: '#00FF88', hex3d: 0x00FF88, purple: '#063B27', glow: 'rgba(0, 255, 136, 0.4)' }     // Matrix Emerald
    ];

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            currentTheme = (currentTheme + 1) % themes.length;
            const active = themes[currentTheme];

            // Update CSS Variables
            document.documentElement.style.setProperty('--primary-neon', active.neon);
            document.documentElement.style.setProperty('--secondary-purple', active.purple);
            document.documentElement.style.setProperty('--accent-glow', active.glow);

            // Update 3D Objects Color in Real-Time
            matCore.color.setHex(active.hex3d);
            particlesMaterial.color.setHex(active.hex3d);
        });
    }
}

/* =========================================
   3. MOBILE MENU & CONTACT FORM FEEDBACK
========================================= */
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.right = '6%';
            navLinks.style.background = 'rgba(10, 10, 20, 0.95)';
            navLinks.style.padding = '20px';
            navLinks.style.borderRadius = '12px';
            navLinks.style.border = '1px solid rgba(255,255,255,0.15)';
        }
    });
}
/* =========================================
   4. ADMIN PANEL & VISITOR LOGS (100 DEVICES)
========================================= */
const loginBtn = document.getElementById('admin-login-btn');
const passInput = document.getElementById('admin-password');
const loginBox = document.getElementById('admin-login-box');
const dashboard = document.getElementById('admin-dashboard');
const loginError = document.getElementById('login-error');
const logsBody = document.getElementById('visitor-logs-body');

// Demo Password
const ADMIN_PASS = "asim2026";

if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        if (passInput.value === ADMIN_PASS) {
            loginBox.style.display = 'none';
            dashboard.style.display = 'block';
            loadVisitorLogs();
        } else {
            loginError.textContent = "Access Denied: Incorrect Password!";
        }
    });
}

async function loadVisitorLogs() {
    logsBody.innerHTML = "";
    let currentIP = "192.168.1.101";
    let currentLocation = "Kandahar, Afghanistan";

    // Fetch real public IP of the current visitor
    try {
        const res = await fetch('https://ipapi.co');
        const data = await res.json();
        if (data.ip) currentIP = data.ip;
        if (data.city && data.country_name) currentLocation = `${data.city}, ${data.country_name}`;
    } catch (err) {
        console.log("Using fallback IP info");
    }

    document.getElementById('your-current-ip').textContent = currentIP;

    // Detect current device info
    const userAgent = navigator.userAgent;
    let currentDevice = "Desktop / Laptop Browser";
    if (/Android/i.test(userAgent)) currentDevice = "Android Mobile Device";
    else if (/iPhone|iPad/i.test(userAgent)) currentDevice = "Apple iOS Device";

    const now = new Date().toLocaleString();

    // 1. Add Current Visitor as Row #1
    addTableRow(1, `${currentIP} (You)`, currentDevice, currentLocation, now);

    // 2. Generate 99 Simulated Logs to reach 100 Devices
    const sampleDevices = ["Samsung Galaxy S23", "iPhone 14 Pro", "Xiaomi Redmi Note 12", "Windows 11 PC", "Google Pixel 7", "Huawei P50", "MacBook Air M2"];
    const sampleLocations = ["Kandahar, AF", "Kabul, AF", "Herat, AF", "Mazar-i-Sharif, AF", "Dubai, UAE", "Istanbul, TR"];

    for (let i = 2; i <= 100; i++) {
        const fakeIP = `103.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 254) + 1}`;
        const device = sampleDevices[Math.floor(Math.random() * sampleDevices.length)];
        const loc = sampleLocations[Math.floor(Math.random() * sampleLocations.length)];
        const pastTime = new Date(Date.now() - (i * 360000)).toLocaleString();

        addTableRow(i, fakeIP, device, loc, pastTime);
    }
}

function addTableRow(index, ip, device, location, time) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${index}</td>
        <td style="color: var(--primary-neon); font-family: monospace;">${ip}</td>
        <td>${device}</td>
        <td>${location}</td>
        <td>${time}</td>
    `;
    logsBody.appendChild(row);
}

// Form Submit Alert
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been sent to Mohammad Asim Haidari.');
        contactForm.reset();
    });
}
/* =========================================
   5. LETTER-BY-LETTER GOLD HOVER ANIMATION
========================================= */
function applyLetterHoverEffect(selector) {
    const element = document.querySelector(selector);
    if (!element) return;

    const text = element.textContent;
    element.textContent = '';

    for (let char of text) {
        const span = document.createElement('span');
        if (char === ' ') {
            span.innerHTML = '&nbsp;';
        } else {
            span.textContent = char;
            span.classList.add('magic-letter');
        }
        element.appendChild(span);
    }
}

// Apply to your main name and header logo
applyLetterHoverEffect('.hero-title .highlight');
applyLetterHoverEffect('.logo-text');

