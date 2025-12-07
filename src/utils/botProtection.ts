
class BotProtection {
  private static instance: BotProtection;
  private humanVerified = false;
  private startTime = Date.now();
  private mouseEvents = 0;
  private keyEvents = 0;
  private touchEvents = 0;
  private scrollEvents = 0;
  private focusEvents = 0;

  private constructor() {
    this.initProtection();
  }

  public static getInstance(): BotProtection {
    if (!BotProtection.instance) {
      BotProtection.instance = new BotProtection();
    }
    return BotProtection.instance;
  }

  private initProtection() {
    // Détection des événements humains
    document.addEventListener('mousemove', () => this.mouseEvents++);
    document.addEventListener('click', () => this.mouseEvents++);
    document.addEventListener('keydown', () => this.keyEvents++);
    document.addEventListener('keyup', () => this.keyEvents++);
    document.addEventListener('touchstart', () => this.touchEvents++);
    document.addEventListener('touchmove', () => this.touchEvents++);
    document.addEventListener('scroll', () => this.scrollEvents++);
    document.addEventListener('focus', () => this.focusEvents++, true);

    // Vérification périodique
    setInterval(() => {
      this.checkHumanBehavior();
    }, 5000);

    // Obfuscation du DOM
    this.obfuscateDOM();
    
    // Protection contre l'inspection
    this.protectDevTools();
    
    // Anti-automation
    this.antiAutomation();
  }

  private checkHumanBehavior(): boolean {
    const timeSpent = Date.now() - this.startTime;
    const totalEvents = this.mouseEvents + this.keyEvents + this.touchEvents + this.scrollEvents + this.focusEvents;
    
    // Vérifications multiples
    const hasUserAgent = navigator.userAgent && navigator.userAgent.length > 0;
    const hasWebdriver = !(window as any).webdriver && !(navigator as any).webdriver;
    const hasPhantom = !(window as any).phantom && !(window as any)._phantom;
    const hasSelenium = !(window as any).selenium && !(document as any).selenium;
    const hasCallPhantom = !(window as any).callPhantom;
    const hasNightmare = !(window as any).__nightmare;
    
    // Vérification des dimensions d'écran
    const hasValidScreen = screen.width > 0 && screen.height > 0;
    
    // Vérification des plugins
    const hasPlugins = navigator.plugins && navigator.plugins.length > 0;
    
    // Vérification du temps de réaction
    const reasonableTime = timeSpent > 2000;
    
    // Vérification des événements
    const hasInteraction = totalEvents > 3 && timeSpent > 10000;
    
    // Vérification de la langue
    const hasLanguage = navigator.language && navigator.language.length > 0;
    
    this.humanVerified = hasUserAgent && hasWebdriver && hasPhantom && 
                        hasSelenium && hasCallPhantom && hasNightmare && 
                        hasValidScreen && hasPlugins && reasonableTime && 
                        hasInteraction && hasLanguage;
    
    return this.humanVerified;
  }

  private obfuscateDOM() {
    // Création de faux éléments pour tromper les scrapers
    const decoyElements = [
      'input[type="hidden"][name="username"]',
      'input[type="hidden"][name="password"]',
      'form[style="display:none"]',
      'div[class="bot-trap"][style="position:absolute;left:-9999px"]'
    ];
    
    decoyElements.forEach(selector => {
      const element = document.createElement('div');
      element.innerHTML = `<${selector.split('[')[0]} style="position:absolute;left:-9999px;opacity:0;pointer-events:none;">`;
      document.body.appendChild(element);
    });
  }

  private protectDevTools() {
    // Détection de la console ouverte
    let devtools = { open: false, orientation: null };
    const threshold = 160;

    setInterval(() => {
      if (window.outerHeight - window.innerHeight > threshold ||
          window.outerWidth - window.innerWidth > threshold) {
        devtools.open = true;
        this.handleDevToolsDetection();
      }
    }, 500);

    // Protection contre le clic droit
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      return false;
    });

    // Protection contre les raccourcis clavier
    document.addEventListener('keydown', (e) => {
      if (e.key === 'F12' || 
          (e.ctrlKey && e.shiftKey && e.key === 'I') ||
          (e.ctrlKey && e.shiftKey && e.key === 'C') ||
          (e.ctrlKey && e.shiftKey && e.key === 'J') ||
          (e.ctrlKey && e.key === 'U')) {
        e.preventDefault();
        return false;
      }
    });
  }

  private antiAutomation() {
    // Protection contre les frameworks d'automatisation
    Object.defineProperty(navigator, 'webdriver', {
      get: () => undefined,
    });

    // Protection contre les propriétés d'automatisation
    Object.defineProperty(window, 'webdriver', {
      get: () => undefined,
    });

    // Anti-détection de Selenium
    Object.defineProperty(window, 'selenium', {
      get: () => undefined,
    });

    // Protection contre Puppeteer
    Object.defineProperty(navigator, 'plugins', {
      get: () => [1, 2, 3, 4, 5],
    });

    // Randomisation des propriétés de performance
    const originalNow = performance.now;
    performance.now = function() {
      return originalNow.call(performance) + Math.random() * 0.1;
    };
  }

  private handleDevToolsDetection() {
    console.clear();
    console.log('%cAccès non autorisé détecté', 'color: red; font-size: 20px; font-weight: bold;');
  }

  public isHuman(): boolean {
    return this.humanVerified;
  }

  public getFingerprint(): string {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    ctx.textBaseline = 'top';
    ctx.font = '14px Arial';
    ctx.fillText('Browser fingerprint', 2, 2);
    
    const fingerprint = [
      navigator.userAgent,
      navigator.language,
      screen.width + 'x' + screen.height,
      new Date().getTimezoneOffset(),
      canvas.toDataURL()
    ].join('|');
    
    return btoa(fingerprint).slice(0, 32);
  }
}

export default BotProtection;
