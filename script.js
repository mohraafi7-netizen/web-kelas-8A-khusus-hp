// Kelas Digital - Creative JS Engine | Full Immersive Features 🌟
// Pure vanilla JS - No dependencies

class KelasApp {
  constructor() {
    this.userData = {
      name: '',
      avatar: '👤',
      xp: 0,
      level: 1,
      tasksDone: 0,
      lessonsDone: 0,
      badges: [],
      theme: 'dark',
      sound: true,
      particles: true
    };
    this.audioContext = null;
    this.init();
  }

  init() {
    this.loadData();
    this.cacheElements();
    this.bindEvents();
    this.checkLogin();
    this.initParticles();
    this.initTypewriter();
    this.updateStats();
    this.themeHandler();
  }

  cacheElements() {
    this.elements = {
      loginScreen: document.getElementById('loginScreen'),
      mainApp: document.getElementById('mainApp'),
      nameInput: document.getElementById('nameInput'),
      enterBtn: document.getElementById('enterBtn'),
      errorMsg: document.getElementById('errorMsg'),
      loginTypewriter: document.getElementById('loginTypewriter'),
      welcomeText: document.getElementById('welcomeText'),
      userName: document.getElementById('userName'),
      userAvatar: document.getElementById('userAvatar'),
      xpProgress: document.getElementById('xpProgress'),
      xpText: document.getElementById('xpText'),
      menuItems: document.querySelectorAll('.menu-item'),
      contentSections: document.querySelectorAll('.content-section'),
      logoutBtn: document.getElementById('logoutBtn'),
      taskCheckboxes: document.querySelectorAll('input[type="checkbox"][id^="task"]'),
      themeToggle: document.getElementById('themeToggle'),
      soundToggle: document.getElementById('soundToggle'),
      particlesToggle: document.getElementById('particlesToggle'),
      resetData: document.getElementById('resetData'),
      saveProfil: document.getElementById('saveProfil'),
      editNameInput: document.getElementById('editNameInput'),
      avatarInput: document.getElementById('avatarInput'),
      editAvatar: document.getElementById('editAvatar'),
      badgeList: document.getElementById('badgeList'),
      lessonsDone: document.getElementById('lessonsDone'),
      tasksDoneEl: document.getElementById('tasksDone'),
      badgesEl: document.getElementById('badges'),
      levelEl: document.getElementById('level'),
      totalXP: document.getElementById('totalXP'),
      currentLevel: document.getElementById('currentLevel'),
      particleCanvas: document.getElementById('particleCanvas'),
      confettiCanvas: document.getElementById('confettiCanvas')
    };
  }

  bindEvents() {
    this.elements.enterBtn.addEventListener('click', () => this.handleLogin());
    this.elements.nameInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleLogin();
    });
    
    // Mobile menu toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        const sidebar = document.querySelector('.sidebar');
        sidebar.classList.toggle('open');
        sidebarOpen = !sidebarOpen;
        if (this.userData.sound) this.playSound('click');
      });
    }
    
    this.elements.menuItems.forEach(item => {
      item.addEventListener('click', (e) => this.switchSection(e.currentTarget.dataset.section));
    });
    this.elements.logoutBtn.addEventListener('click', () => this.logout());
    this.elements.taskCheckboxes.forEach(cb => {
      cb.addEventListener('change', (e) => this.taskComplete(e.target));
    });
    this.elements.themeToggle.addEventListener('change', (e) => this.setTheme(e.target.value));
    this.elements.soundToggle.addEventListener('change', (e) => {
      this.userData.sound = e.target.checked;
      this.saveData();
    });
    this.elements.particlesToggle.addEventListener('change', (e) => {
      this.userData.particles = e.target.checked;
      this.toggleParticles();
    });
    this.elements.resetData.addEventListener('click', () => this.resetAll());
    this.elements.saveProfil.addEventListener('click', () => this.saveProfile());
  }

  loadData() {
    const data = localStorage.getItem('kelasData');
    if (data) {
      this.userData = { ...this.userData, ...JSON.parse(data) };
    }
  }

  saveData() {
    localStorage.setItem('kelasData', JSON.stringify(this.userData));
  }

  checkLogin() {
    if (this.userData.name) {
      this.showMainApp();
      this.updateUI();
    }
  }

  async handleLogin() {
    const name = this.elements.nameInput.value.trim();
    if (!name || name.length < 2) {
      this.showError('Nama minimal 2 karakter!');
      return;
    }

    this.userData.name = name;
    this.saveData();
    
    if (this.userData.sound) this.playSound('login');
    await this.confettiBurst();
    
    this.showMainApp();
    this.updateUI();
    this.elements.nameInput.value = '';
  }

  showMainApp() {
    this.elements.loginScreen.classList.add('hidden');
    this.elements.mainApp.classList.remove('hidden');
  }

  showLogin() {
    this.elements.mainApp.classList.add('hidden');
    this.elements.loginScreen.classList.remove('hidden');
  }

  updateUI() {
    this.elements.userName.textContent = this.userData.name;
    this.elements.userAvatar.textContent = this.userData.avatar;
    this.elements.editAvatar.textContent = this.userData.avatar;
    this.elements.editNameInput.value = this.userData.name;
    this.updateXPBar();
    document.body.dataset.theme = this.userData.theme;
    this.elements.themeToggle.value = this.userData.theme;
    this.elements.soundToggle.checked = this.userData.sound;
    this.elements.particlesToggle.checked = this.userData.particles;
    this.elements.tasksDoneEl.textContent = this.userData.tasksDone;
    this.elements.lessonsDone.textContent = this.userData.lessonsDone;
    this.elements.badgesEl.textContent = this.userData.badges.length;
    this.elements.levelEl.textContent = this.userData.level;
    this.elements.totalXP.textContent = this.userData.xp;
    this.elements.currentLevel.textContent = this.userData.level;
    this.renderBadges();
  }

  async initTypewriter() {
    const loginText = '🌟 Masukkan nama siswa untuk memulai petualangan belajarmu di Kelas Digital Modern! 🌟';
    await this.typeWriter(this.elements.loginTypewriter, loginText, 80);
  }

  typeWriter(element, text, speed = 50) {
    return new Promise(resolve => {
      element.textContent = '';
      let i = 0;
      const type = () => {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(type, speed);
        } else {
          resolve();
        }
      };
      type();
    });
  }

  async switchSection(sectionId) {
    // Update menu active
    this.elements.menuItems.forEach(item => item.classList.remove('active'));
    document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    
    // Update content sections
    this.elements.contentSections.forEach(sec => sec.classList.remove('active'));
    const targetSection = document.getElementById(sectionId) || document.querySelector(`[id="${sectionId}"]`);
    if (targetSection) targetSection.classList.add('active');
    
    // Restart typewriter for home
    if (sectionId === 'home' && this.elements.welcomeText) {
      const welcomeText = `Selamat datang, ${this.userData.name}! 🚀 Kelasmu siap dengan XP ${this.userData.xp}!`;
      await this.typeWriter(this.elements.welcomeText, welcomeText, 80);
    }
    
    // Close mobile sidebar
    if (window.innerWidth <= 768) {
      sidebarOpen = false;
      document.querySelector('.sidebar').classList.remove('open');
    }
    
    if (this.userData.sound) this.playSound('click');
  }

  taskComplete(checkbox) {
    const taskItem = checkbox.closest('.tugas-item');
    if (checkbox.checked && !taskItem.classList.contains('completed')) {
      taskItem.classList.add('completed');
      this.userData.tasksDone++;
      this.addXP(50);
      this.checkLevelUp();
      this.saveData();
      if (this.userData.sound) this.playSound('complete');
      this.confettiBurst();
      this.updateStats();
      
      // Award badge
      if (this.userData.tasksDone % 3 === 0) {
        this.awardBadge(`Task Master ${this.userData.tasksDone / 3}`);
      }
    }
  }

  addXP(amount) {
    this.userData.xp += amount;
    this.updateXPBar();
  }

  updateXPBar() {
    const progress = Math.min((this.userData.xp % 1000) / 10, 100);
    this.elements.xpProgress.style.width = `${progress}%`;
    this.elements.xpText.textContent = `${this.userData.xp} XP`;
  }

  checkLevelUp() {
    const newLevel = Math.floor(this.userData.xp / 1000) + 1;
    if (newLevel > this.userData.level) {
      this.userData.level = newLevel;
      this.awardBadge(`Level ${newLevel} Achieved! 🎉`);
      if (this.userData.sound) this.playSound('levelup');
    }
  }

  awardBadge(name) {
    this.userData.badges.push({ name, date: new Date().toLocaleDateString('id-ID') });
    this.saveData();
    this.renderBadges();
  }

  renderBadges() {
    this.elements.badgeList.innerHTML = this.userData.badges.map(badge => 
      `<span class="badge">${badge.name} (${badge.date})</span>`
    ).join('');
  }

  updateStats() {
    this.elements.tasksDoneEl.textContent = this.userData.tasksDone;
    this.elements.lessonsDone.textContent = this.userData.lessonsDone;
    this.elements.badgesEl.textContent = this.userData.badges.length;
    this.elements.levelEl.textContent = this.userData.level;
  }

  setTheme(theme) {
    this.userData.theme = theme;
    document.body.dataset.theme = theme;
    this.saveData();
  }

  themeHandler() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.dataset.theme = savedTheme;
  }

  initParticles() {
    this.particlesCtx = this.elements.particleCanvas.getContext('2d');
    this.particlesCtx.canvas.width = window.innerWidth;
    this.particlesCtx.canvas.height = window.innerHeight;
    this.particles = [];
    this.createParticles(100);
    this.animateParticles();
  }

  createParticles(count) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        color: `hsl(${Math.random()*360}, 70%, 60%)`
      });
    }
  }

  animateParticles() {
    if (!this.userData.particles) return;
    
    this.particlesCtx.clearRect(0, 0, this.particlesCtx.canvas.width, this.particlesCtx.canvas.height);
    
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha *= 0.99;
      
      if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
      if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;
      if (p.alpha < 0.1) {
        p.x = Math.random() * window.innerWidth;
        p.y = Math.random() * window.innerHeight;
        p.alpha = 1;
      }
      
      this.particlesCtx.save();
      this.particlesCtx.globalAlpha = p.alpha;
      this.particlesCtx.fillStyle = p.color;
      this.particlesCtx.beginPath();
      this.particlesCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.particlesCtx.fill();
      this.particlesCtx.restore();
    });
    
    requestAnimationFrame(() => this.animateParticles());
  }

  toggleParticles() {
    this.elements.particleCanvas.style.display = this.userData.particles ? 'block' : 'none';
  }

  async confettiBurst() {
    this.confettiCtx = this.elements.confettiCanvas.getContext('2d');
    this.confettiCtx.canvas.width = window.innerWidth;
    this.confettiCtx.canvas.height = window.innerHeight;
    
    const confetti = [];
    for (let i = 0; i < 100; i++) {
      confetti.push({
        x: Math.random() * window.innerWidth,
        y: -10,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * 5 + 5,
        size: Math.random() * 5 + 3,
        rotation: Math.random() * 360,
        color: ['#00ff88', '#ff00ff', '#ffd700', '#ff6b6b', '#4ade80'][Math.floor(Math.random()*5)]
      });
    }
    
    const animateConfetti = () => {
      this.confettiCtx.clearRect(0, 0, this.confettiCtx.canvas.width, this.confettiCtx.canvas.height);
      
      let alive = false;
      confetti.forEach(c => {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += 0.1;
        c.rotation += 5;
        
        if (c.y < window.innerHeight) {
          alive = true;
          this.confettiCtx.save();
          this.confettiCtx.translate(c.x, c.y);
          this.confettiCtx.rotate(c.rotation * Math.PI / 180);
          this.confettiCtx.fillStyle = c.color;
          this.confettiCtx.fillRect(-c.size/2, -c.size/2, c.size, c.size);
          this.confettiCtx.restore();
        }
      });
      
      if (alive) requestAnimationFrame(animateConfetti);
      else this.elements.confettiCanvas.style.display = 'none';
    };
    
    this.elements.confettiCanvas.style.display = 'block';
    animateConfetti();
  }

  playSound(type) {
    if (!this.userData.sound) return;
    
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      const createTone = (frequency, duration, type = 'sine') => {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
      };

      switch(type) {
        case 'login':
          createTone(523, 0.2); // C5
          setTimeout(() => createTone(659, 0.2), 200); // E5
          setTimeout(() => createTone(784, 0.5), 400); // G5
          break;
        case 'complete':
          createTone(784, 0.1, 'square');
          setTimeout(() => createTone(880, 0.1, 'square'), 100);
          setTimeout(() => createTone(988, 0.3, 'square'), 200);
          break;
        case 'levelup':
          createTone(523, 0.1);
          setTimeout(() => createTone(659, 0.1), 100);
          setTimeout(() => createTone(784, 0.1), 200);
          setTimeout(() => createTone(988, 0.8), 300);
          break;
        case 'click':
          createTone(800, 0.05);
          break;
      }
    } catch(e) {
      console.log('Audio not supported');
    }
  }

  saveProfile() {
    const newName = this.elements.editNameInput.value.trim();
    const newAvatar = this.elements.avatarInput.value.trim() || this.userData.avatar;
    
    if (newName && newName !== this.userData.name) {
      this.userData.name = newName;
      this.elements.userName.textContent = newName;
    }
    
    if (newAvatar.length <= 2) {
      this.userData.avatar = newAvatar;
      this.elements.userAvatar.textContent = newAvatar;
      this.elements.editAvatar.textContent = newAvatar;
    }
    
    this.saveData();
    this.elements.editNameInput.value = '';
    this.elements.avatarInput.value = '';
    
    if (this.userData.sound) this.playSound('complete');
  }

  logout() {
    localStorage.removeItem('kelasData');
    this.showLogin();
    this.elements.loginTypewriter.textContent = '';
    this.initTypewriter();
  }

  resetAll() {
    if (confirm('Yakin reset semua data? Progress hilang selamanya! 😱')) {
      localStorage.clear();
      location.reload();
    }
  }

  handleResize() {
    if (this.elements.particleCanvas) {
      this.elements.particleCanvas.width = window.innerWidth;
      this.elements.particleCanvas.height = window.innerHeight;
    }
  }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  new KelasApp();
});

// Responsive sidebar for mobile
let sidebarOpen = false;
document.addEventListener('click', (e) => {
  if (window.innerWidth <= 768 && e.target.closest('.menu-item')) {
    sidebarOpen = !sidebarOpen;
    document.querySelector('.sidebar').classList.toggle('open', sidebarOpen);
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    sidebarOpen = false;
    document.querySelector('.sidebar').classList.remove('open');
  }
});

/* Fixed scroll observer conflict with menu switching */
