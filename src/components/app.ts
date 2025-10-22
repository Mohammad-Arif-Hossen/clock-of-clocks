import { Clock } from "$src/components/clock";
import { El } from "$src/components/element";
import { particleSystem } from "$src/components/particles";
import { hoverEffects } from "$src/components/hover";

import { now, toggleTimeFormat } from "$src/utilities/time";

import type { Time } from "$src/types/time";

class App {
  time: Time = now();
  intervalId: number | null = null;
  resizeTimeout: number | null = null;
  lastUpdate: number = 0;
  minUpdateInterval: number = 50; // Minimum time between updates (ms)
  lastDateUpdate: number = 0;
  dateUpdateInterval: number = 60000; // Update date every minute
  private particlesEnabled: boolean = true;

  init() {
    try {
      El.append("app", Clock.create());
      
      const appElement = document.getElementById("app");
      if (appElement) {
        appElement.classList.add("clock-loaded");
      }
      
      this.tick();
      
      window.addEventListener('resize', this.handleResize.bind(this));
      
      window.addEventListener('keydown', this.handleKeyDown.bind(this));
      
      if (this.particlesEnabled) {
        particleSystem.init();
      }
      
      hoverEffects.init();
    } catch (error) {
      console.error("Failed to initialize clock:", error);
      this.showErrorMessage("Failed to initialize clock. Please refresh the page.");
    }
  }

  interval() {
    try {
      const currentTime = Date.now();
      
      if (currentTime - this.lastUpdate < this.minUpdateInterval) {
        return;
      }
      
      this.lastUpdate = currentTime;
      const time = now();

      Clock.tick(time);
      this.time = time;
      
      if (currentTime - this.lastDateUpdate >= this.dateUpdateInterval) {
        this.updateDateDisplay();
        this.lastDateUpdate = currentTime;
      }
    } catch (error) {
      console.error("Error updating clock:", error);
    }
  }

  tick() {
    try {
      this.interval();
      
      this.intervalId = setInterval(() => this.interval(), 250) as unknown as number;
    } catch (error) {
      console.error("Failed to start clock updates:", error);
      this.showErrorMessage("Failed to start clock updates.");
    }
  }
  
  handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'h' || event.key === 'H') {
      const is12HourFormat = toggleTimeFormat();
      
      this.interval();
      
      this.showFormatIndicator(is12HourFormat ? "12-hour" : "24-hour");
    }
    else if (event.key === 'p' || event.key === 'P') {
      this.toggleParticles();
    }
  }
  
  toggleParticles() {
    this.particlesEnabled = !this.particlesEnabled;
    
    if (this.particlesEnabled) {
      particleSystem.init();
      this.showFormatIndicator("Particles enabled");
    } else {
      particleSystem.cleanup();
      this.showFormatIndicator("Particles disabled");
    }
  }
  
  showFormatIndicator(format: string) {
    const existingIndicator = document.getElementById("format-indicator");
    if (existingIndicator) {
      existingIndicator.remove();
    }
    
    const indicator = document.createElement("div");
    indicator.id = "format-indicator";
    indicator.textContent = format;
    indicator.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 10px 20px;
      border-radius: 4px;
      z-index: 1000;
      font-size: 14px;
      backdrop-filter: blur(4px);
    `;
    
    document.body.appendChild(indicator);
    
    setTimeout(() => {
      if (indicator.parentNode) {
        indicator.parentNode.removeChild(indicator);
      }
    }, 2000);
  }
  
  updateDateDisplay() {
    try {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      const dateString = now.toLocaleDateString('en-US', options);
      
      const dateDisplay = document.getElementById("date-display");
      if (dateDisplay) {
        dateDisplay.textContent = dateString;
      }
    } catch (error) {
      console.error("Error updating date display:", error);
    }
  }
  
  handleResize() {
    if (this.resizeTimeout) {
      clearTimeout(this.resizeTimeout);
    }
    
    this.resizeTimeout = setTimeout(() => {
      try {
        const time = now();
        Clock.tick(time);
          this.updateDateDisplay();
      } catch (error) {
        console.error("Error during resize update:", error);
      }
      this.resizeTimeout = null;
    }, 100) as unknown as number;
  }
  
  cleanup() {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    
    if (this.resizeTimeout !== null) {
      clearTimeout(this.resizeTimeout);
      this.resizeTimeout = null;
    }
    
    window.removeEventListener('resize', this.handleResize.bind(this));
    window.removeEventListener('keydown', this.handleKeyDown.bind(this));
    
    particleSystem.cleanup();
    
    hoverEffects.cleanup();
  }
  
  showErrorMessage(message: string) {
    const errorElement = document.createElement("div");
    errorElement.textContent = message;
    errorElement.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #ff4444;
      color: white;
      padding: 10px 20px;
      border-radius: 4px;
      z-index: 1000;
    `;
    document.body.appendChild(errorElement);
    
    setTimeout(() => {
      if (errorElement.parentNode) {
        errorElement.parentNode.removeChild(errorElement);
      }
    }, 5000);
  }
}

export const app = new App();