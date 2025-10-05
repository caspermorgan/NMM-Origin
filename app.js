// NMM Origins - Kinetic Minimalism Application
// Philosophy: Every animation serves a purpose, every interaction has meaning

/**
 * Application Data - Series and Episodes
 * This represents the content structure for our documentary platform
 */
const appData = {
    series: [
        {
            id: 1,
            slug: "witch-trials",
            title: "The Dark History of Witch Trials",
            synopsis: "Uncovering the truth behind one of history's most misunderstood periods",
            poster_url: "/posters/witch-trials.jpg",
            tags: ["history", "documentary", "mythology"]
        },
        {
            id: 2,
            slug: "flat-earth-debunked",
            title: "Flat Earth: Science vs. Belief",
            synopsis: "A rational examination of flat earth theories and scientific evidence",
            poster_url: "/posters/flat-earth.jpg",
            tags: ["science", "debunked", "education"]
        },
        {
            id: 3,
            slug: "ancient-aliens",
            title: "Ancient Aliens: Fact or Fiction?",
            synopsis: "Analyzing claims about extraterrestrial influence on ancient civilizations",
            poster_url: "/posters/ancient-aliens.jpg",
            tags: ["archaeology", "skepticism", "ancient-history"]
        }
    ],
    episodes: [
        {
            id: 1,
            series_id: 1,
            episode_number: 1,
            title: "Salem: The Beginning",
            video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
            transcript: [
                { time: 0.5, line: "In 1692, Salem Massachusetts became ground zero for one of history's most infamous witch hunts." },
                { time: 5.2, line: "But what really happened in this small Puritan community?" },
                { time: 10.8, line: "Today, we'll separate fact from fiction in the Salem witch trials." },
                { time: 16.3, line: "The accusations began with a group of young girls experiencing mysterious fits." },
                { time: 22.1, line: "Their behavior would spark a chain of events that would claim 20 lives." }
            ]
        },
        {
            id: 2,
            series_id: 1,
            episode_number: 2,
            title: "The Accused",
            video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
            transcript: [
                { time: 1.0, line: "The first accusations came from a group of young girls experiencing mysterious fits." },
                { time: 6.5, line: "But who were the women they accused, and why were they targeted?" },
                { time: 12.2, line: "Social tensions and economic factors played crucial roles in determining who faced accusations." }
            ]
        },
        {
            id: 3,
            series_id: 2,
            episode_number: 1,
            title: "The Science of Spheres",
            video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
            transcript: [
                { time: 0.8, line: "For centuries, humanity has understood that Earth is a sphere." },
                { time: 5.5, line: "Yet some continue to believe in a flat Earth model." },
                { time: 11.2, line: "Let's examine the evidence that proves our planet's true shape." }
            ]
        },
        {
            id: 4,
            series_id: 3,
            episode_number: 1,
            title: "Pyramids and Aliens",
            video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
            transcript: [
                { time: 1.2, line: "The pyramids of Giza stand as testaments to human ingenuity." },
                { time: 6.8, line: "But were they built with extraterrestrial assistance?" },
                { time: 13.5, line: "Archaeological evidence tells a different story." }
            ]
        }
    ],
    comments: [
        {
            id: 1,
            user_id: "user-1",
            episode_id: 1,
            content: "Fascinating episode! I had no idea about the economic factors behind the accusations.",
            created_at: "2025-10-01T10:30:00Z",
            author: "Documentary Enthusiast"
        },
        {
            id: 2,
            user_id: "user-2",
            episode_id: 3,
            content: "Great explanation of the scientific evidence. Really helps debunk the myths.",
            created_at: "2025-10-02T14:20:00Z",
            author: "Science Teacher"
        }
    ]
};

/**
 * Global Application State
 * Manages the current state of the application
 */
class AppState {
    constructor() {
        this.currentUser = null;
        this.currentEpisode = null;
        this.currentSection = 'hero';
        this.isLoading = true;
        this.chatMessages = [
            {
                type: 'ai',
                content: 'Hello! I can help you discuss and analyze the content from our documentary series. What would you like to explore?'
            }
        ];
    }

    setUser(user) {
        this.currentUser = user;
    }

    setCurrentEpisode(episode) {
        this.currentEpisode = episode;
    }

    setCurrentSection(section) {
        this.currentSection = section;
    }

    addChatMessage(type, content) {
        this.chatMessages.push({ type, content });
    }
}

// Initialize global state
const appState = new AppState();

/**
 * 3D Loader Animation - Cinematic Particle System
 * Creates thousands of particles that form the "NMM" logo
 */
class ParticleLoader {
    constructor() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: document.getElementById('loader-canvas'),
            antialias: true,
            alpha: true
        });
        
        this.particles = [];
        this.particleCount = 2000;
        this.animationProgress = 0;
        this.isComplete = false;

        this.init();
    }

    init() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x121212, 1);
        this.camera.position.z = 100;

        // Create particle system
        this.createParticles();
        this.animate();
    }

    createParticles() {
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(this.particleCount * 3);
        const colors = new Float32Array(this.particleCount * 3);
        const targetPositions = new Float32Array(this.particleCount * 3);

        // Generate random starting positions and NMM target positions
        for (let i = 0; i < this.particleCount; i++) {
            // Random starting positions in sphere
            positions[i * 3] = (Math.random() - 0.5) * 200;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 200;

            // Target positions forming "NMM" shape
            const letterIndex = Math.floor(i / (this.particleCount / 3));
            const offsetX = (letterIndex - 1) * 25;
            
            if (letterIndex === 0 || letterIndex === 2) { // N and M shapes
                targetPositions[i * 3] = offsetX + (Math.random() - 0.5) * 20;
                targetPositions[i * 3 + 1] = (Math.random() - 0.5) * 40;
                targetPositions[i * 3 + 2] = 0;
            } else { // M shape (middle)
                targetPositions[i * 3] = offsetX + (Math.random() - 0.5) * 20;
                targetPositions[i * 3 + 1] = (Math.random() - 0.5) * 40;
                targetPositions[i * 3 + 2] = 0;
            }

            // Colors - blue gradient
            colors[i * 3] = 0.0;     // R
            colors[i * 3 + 1] = 0.5; // G
            colors[i * 3 + 2] = 1.0; // B
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('targetPosition', new THREE.BufferAttribute(targetPositions, 3));

        const material = new THREE.PointsMaterial({
            size: 2,
            vertexColors: true,
            transparent: true,
            opacity: 0.8
        });

        this.particleSystem = new THREE.Points(geometry, material);
        this.scene.add(this.particleSystem);
    }

    animate() {
        if (this.isComplete) return;

        requestAnimationFrame(() => this.animate());

        // Update particle positions with smooth interpolation
        const positions = this.particleSystem.geometry.attributes.position.array;
        const targetPositions = this.particleSystem.geometry.attributes.targetPosition.array;
        
        this.animationProgress += 0.008;
        const progress = Math.min(this.animationProgress, 1);
        const easeProgress = this.easeInOutCubic(progress);

        for (let i = 0; i < this.particleCount; i++) {
            const i3 = i * 3;
            
            // Smooth interpolation to target positions
            positions[i3] = THREE.MathUtils.lerp(positions[i3], targetPositions[i3], easeProgress * 0.1);
            positions[i3 + 1] = THREE.MathUtils.lerp(positions[i3 + 1], targetPositions[i3 + 1], easeProgress * 0.1);
            positions[i3 + 2] = THREE.MathUtils.lerp(positions[i3 + 2], targetPositions[i3 + 2], easeProgress * 0.1);
        }

        this.particleSystem.geometry.attributes.position.needsUpdate = true;
        this.particleSystem.rotation.y += 0.005;

        this.renderer.render(this.scene, this.camera);

        // Complete animation after particles form the logo
        if (progress >= 0.95 && !this.isComplete) {
            this.isComplete = true;
            setTimeout(() => {
                this.completeLoading();
            }, 1000);
        }
    }

    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }

    completeLoading() {
        const loader = document.getElementById('loader-container');
        const app = document.getElementById('app');
        
        // Fade out loader, fade in app
        loader.classList.add('fade-out');
        
        setTimeout(() => {
            loader.style.display = 'none';
            app.classList.remove('hidden');
            appState.isLoading = false;
            
            // Initialize hero section after loader completes
            if (window.innerWidth > 768) {
                initHeroSection();
            }
        }, 500);
    }

    resize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

/**
 * 3D Hero Section - Glass Tiles with Parallax
 * Creates floating glass tiles that respond to mouse movement
 */
class HeroSection {
    constructor() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({
            canvas: document.getElementById('hero-canvas'),
            alpha: true,
            antialias: true
        });

        this.mouse = { x: 0, y: 0 };
        this.tiles = [];
        
        this.init();
    }

    init() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x000000, 0);
        this.camera.position.z = 50;

        // Add ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);

        // Add directional light
        const directionalLight = new THREE.DirectionalLight(0x007BFF, 1);
        directionalLight.position.set(10, 10, 5);
        this.scene.add(directionalLight);

        this.createGlassTiles();
        this.setupEventListeners();
        this.animate();
    }

    createGlassTiles() {
        const tileData = appData.series.slice(0, 3);
        
        tileData.forEach((series, index) => {
            const geometry = new THREE.BoxGeometry(12, 8, 0.5);
            const material = new THREE.MeshPhysicalMaterial({
                transparent: true,
                opacity: 0.3,
                roughness: 0.1,
                metalness: 0.1,
                transmission: 0.9,
                thickness: 0.5,
                color: 0x007BFF
            });

            const tile = new THREE.Mesh(geometry, material);
            
            // Position tiles in a curved formation
            const angle = (index - 1) * (Math.PI / 6);
            tile.position.x = Math.sin(angle) * 20;
            tile.position.y = Math.cos(angle) * 5 - 5;
            tile.position.z = Math.cos(angle) * -5;
            
            tile.rotation.y = angle * 0.5;
            
            // Store series data for interaction
            tile.userData = series;
            
            this.scene.add(tile);
            this.tiles.push(tile);
        });
    }

    setupEventListeners() {
        document.addEventListener('mousemove', (event) => {
            this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Parallax effect based on mouse movement
        this.camera.position.x = this.mouse.x * 5;
        this.camera.position.y = this.mouse.y * 5;
        this.camera.lookAt(0, 0, 0);

        // Animate tile rotations
        this.tiles.forEach((tile, index) => {
            tile.rotation.y += 0.005;
            tile.position.y += Math.sin(Date.now() * 0.001 + index) * 0.01;
        });

        this.renderer.render(this.scene, this.camera);
    }

    resize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

/**
 * Navigation Manager
 * Handles smooth scrolling and section navigation
 */
class NavigationManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Series navigation
        const seriesLink = document.querySelector('.nav-link[href="#"]');
        if (seriesLink && seriesLink.textContent === 'Series') {
            seriesLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.scrollToSection('series-section');
            });
        }

        // About navigation  
        const aboutLink = document.querySelectorAll('.nav-link[href="#"]')[1];
        if (aboutLink && aboutLink.textContent === 'About') {
            aboutLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.showAboutContent();
            });
        }
    }

    scrollToSection(sectionClass) {
        const section = document.querySelector(`.${sectionClass}`);
        if (section) {
            section.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            appState.setCurrentSection(sectionClass);
        }
    }

    showAboutContent() {
        // Create about content overlay
        const aboutOverlay = document.createElement('div');
        aboutOverlay.className = 'about-overlay';
        aboutOverlay.innerHTML = `
            <div class="about-content">
                <div class="about-header">
                    <h2>About NMM Origins</h2>
                    <button class="about-close">&times;</button>
                </div>
                <div class="about-body">
                    <h3>Our Philosophy: Kinetic Minimalism</h3>
                    <p>At NMM Origins, we believe that every animation should serve a purpose, and every design element should have meaning. This is the essence of Kinetic Minimalism.</p>
                    
                    <h3>Our Mission</h3>
                    <p>We create documentary content that separates fact from fiction, using immersive technology to enhance understanding and engagement.</p>
                    
                    <h3>The Experience</h3>
                    <p>Our platform combines 3D visualizations, interactive transcripts, and AI-powered discussions to create a premium documentary viewing experience.</p>
                    
                    <h3>Technology Stack</h3>
                    <ul>
                        <li>Next.js 14 with App Router</li>
                        <li>React Three Fiber for 3D graphics</li>
                        <li>Framer Motion for smooth animations</li>
                        <li>Supabase for backend services</li>
                    </ul>
                </div>
            </div>
        `;

        // Add styles for about overlay
        aboutOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0, 0, 0, 0.9);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 3000;
            animation: fadeIn 0.3s ease-out;
        `;

        const aboutContentStyle = `
            background: var(--secondary-dark);
            border-radius: 16px;
            max-width: 600px;
            max-height: 80vh;
            overflow: hidden;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
            animation: slideIn 0.3s ease-out;
        `;

        const aboutContent = aboutOverlay.querySelector('.about-content');
        aboutContent.style.cssText = aboutContentStyle;

        const aboutHeader = aboutOverlay.querySelector('.about-header');
        aboutHeader.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: var(--space-xl);
            border-bottom: 1px solid var(--glass-border);
        `;

        const aboutBody = aboutOverlay.querySelector('.about-body');
        aboutBody.style.cssText = `
            padding: var(--space-xl);
            max-height: 60vh;
            overflow-y: auto;
        `;

        const aboutClose = aboutOverlay.querySelector('.about-close');
        aboutClose.style.cssText = `
            background: none;
            border: none;
            color: var(--text-secondary);
            font-size: var(--font-size-2xl);
            cursor: pointer;
            transition: color var(--duration-fast) var(--easing);
        `;

        aboutClose.addEventListener('click', () => {
            aboutOverlay.remove();
        });

        aboutOverlay.addEventListener('click', (e) => {
            if (e.target === aboutOverlay) {
                aboutOverlay.remove();
            }
        });

        document.body.appendChild(aboutOverlay);
    }
}

/**
 * Series Management
 * Handles the display and interaction with series cards
 */
class SeriesManager {
    constructor() {
        this.init();
    }

    init() {
        this.renderSeriesGrid();
        this.renderGlassTiles();
    }

    renderGlassTiles() {
        const container = document.getElementById('glass-tiles');
        container.innerHTML = '';

        appData.series.forEach((series, index) => {
            const tile = document.createElement('div');
            tile.className = 'glass-tile';
            tile.style.animationDelay = `${index * 0.2}s`;
            
            tile.innerHTML = `
                <h3>${series.title}</h3>
                <p>${series.synopsis}</p>
                <div class="tile-meta">
                    <span>${series.tags.join(', ')}</span>
                    <span>Episodes: ${this.getEpisodeCount(series.id)}</span>
                </div>
            `;

            tile.addEventListener('click', () => {
                this.showSeriesEpisodes(series);
            });

            container.appendChild(tile);
        });
    }

    renderSeriesGrid() {
        const grid = document.getElementById('series-grid');
        grid.innerHTML = '';

        appData.series.forEach((series, index) => {
            const card = document.createElement('div');
            card.className = 'series-card';
            card.style.animationDelay = `${index * 0.1}s`;
            
            // Generate a color based on series ID for visual variety
            const colors = ['#007BFF', '#28a745', '#dc3545'];
            const bgColor = colors[index % colors.length];
            
            card.innerHTML = `
                <div class="series-card-image" style="background: linear-gradient(135deg, ${bgColor}, ${bgColor}aa);">
                    ${series.title.split(' ')[0]}
                </div>
                <div class="series-card-content">
                    <h3>${series.title}</h3>
                    <p>${series.synopsis}</p>
                    <div class="series-card-meta">
                        <span>${series.tags.join(' • ')}</span>
                        <span>Episodes: ${this.getEpisodeCount(series.id)}</span>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => {
                this.showSeriesEpisodes(series);
            });

            grid.appendChild(card);
        });
    }

    getEpisodeCount(seriesId) {
        return appData.episodes.filter(ep => ep.series_id === seriesId).length;
    }

    showSeriesEpisodes(series) {
        const episodes = appData.episodes.filter(ep => ep.series_id === series.id);
        if (episodes.length > 0) {
            episodePlayer.showEpisode(episodes[0]);
        }
    }
}

/**
 * Episode Player
 * Manages the video player and interactive transcript
 */
class EpisodePlayer {
    constructor() {
        this.currentEpisode = null;
        this.video = null;
        this.isPlaying = false;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Modal close
        document.getElementById('modal-close').addEventListener('click', () => {
            this.hideModal();
        });

        // Click outside modal to close
        document.getElementById('episode-modal').addEventListener('click', (e) => {
            if (e.target.id === 'episode-modal') {
                this.hideModal();
            }
        });
    }

    showEpisode(episode) {
        this.currentEpisode = episode;
        appState.setCurrentEpisode(episode);
        
        // Update modal content
        document.getElementById('episode-title').textContent = episode.title;
        
        // Setup video
        this.video = document.getElementById('episode-video');
        this.video.src = episode.video_url;
        
        // Setup transcript
        this.renderTranscript();
        
        // Setup video event listeners
        this.setupVideoListeners();
        
        // Load and display comments
        this.loadComments();
        
        // Show modal
        this.showModal();
    }

    renderTranscript() {
        const transcriptContainer = document.getElementById('transcript');
        transcriptContainer.innerHTML = '';

        this.currentEpisode.transcript.forEach((line, index) => {
            const lineElement = document.createElement('div');
            lineElement.className = 'transcript-line';
            lineElement.textContent = line.line;
            lineElement.dataset.time = line.time;
            
            lineElement.addEventListener('click', () => {
                this.seekToTime(line.time);
                this.highlightTranscriptLine(index);
            });

            transcriptContainer.appendChild(lineElement);
        });
    }

    setupVideoListeners() {
        this.video.addEventListener('timeupdate', () => {
            this.updateTranscriptHighlight();
        });

        this.video.addEventListener('loadedmetadata', () => {
            // Video is ready to play
            console.log('Video loaded:', this.currentEpisode.title);
        });
    }

    updateTranscriptHighlight() {
        if (!this.video || !this.currentEpisode) return;
        
        const currentTime = this.video.currentTime;
        const transcriptLines = document.querySelectorAll('.transcript-line');
        
        // Find the current transcript line based on video time
        let currentLineIndex = -1;
        for (let i = 0; i < this.currentEpisode.transcript.length; i++) {
            const line = this.currentEpisode.transcript[i];
            const nextLine = this.currentEpisode.transcript[i + 1];
            
            if (currentTime >= line.time && (!nextLine || currentTime < nextLine.time)) {
                currentLineIndex = i;
                break;
            }
        }

        // Update highlight
        transcriptLines.forEach((line, index) => {
            line.classList.toggle('active', index === currentLineIndex);
        });
    }

    seekToTime(time) {
        if (this.video) {
            this.video.currentTime = time;
        }
    }

    highlightTranscriptLine(index) {
        const lines = document.querySelectorAll('.transcript-line');
        lines.forEach((line, i) => {
            line.classList.toggle('active', i === index);
        });
    }

    loadComments() {
        const commentsList = document.getElementById('comments-list');
        const episodeComments = appData.comments.filter(comment => 
            comment.episode_id === this.currentEpisode.id
        );

        commentsList.innerHTML = '';

        episodeComments.forEach(comment => {
            const commentElement = document.createElement('div');
            commentElement.className = 'comment';
            
            const timeAgo = this.formatTimeAgo(new Date(comment.created_at));
            
            commentElement.innerHTML = `
                <div class="comment-author">${comment.author} • ${timeAgo}</div>
                <div class="comment-content">${comment.content}</div>
            `;

            commentsList.appendChild(commentElement);
        });
    }

    formatTimeAgo(date) {
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);
        
        if (diffInSeconds < 60) return 'Just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        return `${Math.floor(diffInSeconds / 86400)}d ago`;
    }

    showModal() {
        const modal = document.getElementById('episode-modal');
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    hideModal() {
        const modal = document.getElementById('episode-modal');
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        
        // Pause video
        if (this.video) {
            this.video.pause();
        }
    }
}

/**
 * Chat Interface
 * Handles AI-powered discussions about content
 */
class ChatInterface {
    constructor() {
        this.isOpen = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderMessages();
    }

    setupEventListeners() {
        // Chat toggle
        document.getElementById('chat-toggle').addEventListener('click', () => {
            this.toggleChat();
        });

        // Close chat
        document.getElementById('chat-close').addEventListener('click', () => {
            this.closeChat();
        });

        // Send message
        document.getElementById('chat-send').addEventListener('click', () => {
            this.sendMessage();
        });

        // Enter key to send
        document.getElementById('chat-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }

    toggleChat() {
        if (this.isOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    }

    openChat() {
        this.isOpen = true;
        document.getElementById('chat-panel').classList.remove('hidden');
        document.getElementById('chat-input').focus();
    }

    closeChat() {
        this.isOpen = false;
        document.getElementById('chat-panel').classList.add('hidden');
    }

    sendMessage() {
        const input = document.getElementById('chat-input');
        const message = input.value.trim();
        
        if (!message) return;

        // Add user message
        appState.addChatMessage('user', message);
        input.value = '';
        
        this.renderMessages();
        
        // Simulate AI response
        setTimeout(() => {
            const aiResponse = this.generateAIResponse(message);
            appState.addChatMessage('ai', aiResponse);
            this.renderMessages();
        }, 1000);
    }

    generateAIResponse(userMessage) {
        // Simple AI simulation based on keywords
        const message = userMessage.toLowerCase();
        
        if (message.includes('salem') || message.includes('witch')) {
            return "The Salem witch trials are a fascinating case study in mass hysteria and social dynamics. The economic tensions and religious fervor of the time created a perfect storm for the accusations to spread.";
        }
        
        if (message.includes('flat earth')) {
            return "The flat earth theory demonstrates how conspiracy theories can persist despite overwhelming scientific evidence. It's important to understand the psychological factors that make people susceptible to such beliefs.";
        }
        
        if (message.includes('ancient aliens')) {
            return "While the idea of ancient alien visitation is intriguing, it often underestimates the incredible capabilities of ancient civilizations. Archaeological evidence shows remarkable human ingenuity throughout history.";
        }

        if (message.includes('documentary') || message.includes('episode')) {
            return "Our documentaries aim to present evidence-based analysis while exploring the human stories behind historical events. What specific aspect would you like to discuss further?";
        }
        
        return "That's an interesting question! Our documentary series explores these topics in depth. Have you watched any of the episodes yet? I'd be happy to discuss specific content from the series.";
    }

    renderMessages() {
        const container = document.getElementById('chat-messages');
        container.innerHTML = '';

        appState.chatMessages.forEach(message => {
            const messageElement = document.createElement('div');
            messageElement.className = `chat-message ${message.type}-message`;
            
            const contentElement = document.createElement('p');
            contentElement.textContent = message.content;
            messageElement.appendChild(contentElement);
            
            container.appendChild(messageElement);
        });

        // Scroll to bottom
        container.scrollTop = container.scrollHeight;
    }
}

/**
 * Authentication System
 * Handles user login and registration
 */
class AuthSystem {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Auth button in header
        document.getElementById('auth-btn').addEventListener('click', () => {
            this.showAuthModal();
        });

        // Auth modal close
        document.getElementById('auth-close').addEventListener('click', () => {
            this.hideAuthModal();
        });

        // Click outside modal to close
        document.getElementById('auth-modal').addEventListener('click', (e) => {
            if (e.target.id === 'auth-modal') {
                this.hideAuthModal();
            }
        });
    }

    showAuthModal() {
        const modal = document.getElementById('auth-modal');
        modal.classList.remove('hidden');
    }

    hideAuthModal() {
        const modal = document.getElementById('auth-modal');
        modal.classList.add('hidden');
    }

    // Simulate authentication
    authenticate(email, password) {
        // In a real app, this would connect to Supabase
        const user = {
            id: 'user-' + Date.now(),
            email: email,
            full_name: 'Documentary Enthusiast'
        };
        
        appState.setUser(user);
        this.updateAuthUI();
        this.hideAuthModal();
    }

    updateAuthUI() {
        const authBtn = document.getElementById('auth-btn');
        if (appState.currentUser) {
            authBtn.textContent = appState.currentUser.full_name;
        } else {
            authBtn.textContent = 'Sign In';
        }
    }
}

/**
 * Application Initialization
 * Sets up all components and starts the experience
 */
function initApplication() {
    // Initialize 3D particle loader
    const loader = new ParticleLoader();
    
    // Initialize other components
    window.navigationManager = new NavigationManager();
    window.seriesManager = new SeriesManager();
    window.episodePlayer = new EpisodePlayer();
    window.chatInterface = new ChatInterface();
    window.authSystem = new AuthSystem();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        if (loader && !loader.isComplete) {
            loader.resize();
        }
        if (window.heroSection) {
            window.heroSection.resize();
        }
    });
}

/**
 * Initialize Hero Section (called after loader completes)
 */
function initHeroSection() {
    if (window.innerWidth > 768) {
        window.heroSection = new HeroSection();
    }
}

// Add CSS for about overlay animations
const aboutStyles = document.createElement('style');
aboutStyles.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideIn {
        from { 
            opacity: 0;
            transform: translateY(30px) scale(0.9);
        }
        to { 
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }

    .about-overlay h3 {
        color: var(--accent-blue);
        margin: var(--space-lg) 0 var(--space-md) 0;
    }

    .about-overlay h3:first-of-type {
        margin-top: 0;
    }

    .about-overlay ul {
        padding-left: var(--space-xl);
        color: var(--text-secondary);
    }

    .about-overlay li {
        margin-bottom: var(--space-sm);
    }

    .about-close:hover {
        color: var(--text-primary) !important;
    }
`;
document.head.appendChild(aboutStyles);

/**
 * Utility Functions
 */
function lerp(start, end, factor) {
    return start + (end - start) * factor;
}

function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

// Performance monitoring
function logPerformance() {
    if (window.performance) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        console.log(`NMM Origins loaded in ${loadTime}ms - Kinetic Minimalism achieved`);
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('NMM Origins: Kinetic Minimalism Loading...');
    initApplication();
    
    // Log performance after everything is loaded
    window.addEventListener('load', logPerformance);
});

// Handle page visibility for performance optimization
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is not visible
        if (window.heroSection) {
            window.heroSection.renderer.setAnimationLoop(null);
        }
    } else {
        // Resume animations when page becomes visible
        if (window.heroSection) {
            window.heroSection.animate();
        }
    }
});

// Export for debugging
window.NMMOrigins = {
    appState,
    appData,
    ParticleLoader,
    HeroSection,
    NavigationManager,
    SeriesManager,
    EpisodePlayer,
    ChatInterface,
    AuthSystem
};