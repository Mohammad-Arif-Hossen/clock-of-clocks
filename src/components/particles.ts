interface Particle {
  element: HTMLElement;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  hue: number;
}

class ParticleSystem {
  private particles: Particle[] = [];
  private particleContainer: HTMLElement | null = null;
  private animationFrameId: number | null = null;
  private isActive: boolean = false;

  init() {
    const container = document.getElementById("app");
    if (container) {
      this.particleContainer = document.createElement("div");
      this.particleContainer.id = "particle-container";
      container.appendChild(this.particleContainer);
      
      this.addParticleStyles();
      
      this.createParticles(50);
      
      this.isActive = true;
      this.animate();
    }
  }

  private createParticles(count: number) {
    for (let i = 0; i < count; i++) {
      this.createParticle();
    }
  }

  private createParticle() {
    if (!this.particleContainer) return;
    
    const particleElement = document.createElement("div");
    particleElement.classList.add("particle");
    
    const size = Math.random() * 4 + 1; // 1-5px
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    
    particleElement.style.width = `${size}px`;
    particleElement.style.height = `${size}px`;
    particleElement.style.borderRadius = "50%";
    particleElement.style.position = "absolute";
    particleElement.style.pointerEvents = "none";
    
    this.particleContainer.appendChild(particleElement);
    
    const particle: Particle = {
      element: particleElement,
      x,
      y,
      size,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      hue: this.getTimeBasedHue()
    };
    
    this.particles.push(particle);
    this.updateParticle(particle);
  }

  private updateParticle(particle: Particle) {
    particle.x += particle.speedX;
    particle.y += particle.speedY;
    
    if (particle.x > window.innerWidth) particle.x = 0;
    if (particle.x < 0) particle.x = window.innerWidth;
    if (particle.y > window.innerHeight) particle.y = 0;
    if (particle.y < 0) particle.y = window.innerHeight;
    
    particle.hue = this.getTimeBasedHue();
    
    particle.element.style.left = `${particle.x}px`;
    particle.element.style.top = `${particle.y}px`;
    particle.element.style.opacity = particle.opacity.toString();
    particle.element.style.backgroundColor = `hsla(${particle.hue}, 70%, 60%, ${particle.opacity})`;
  }

  private getTimeBasedHue(): number {
    const now = new Date();
    const hours = now.getHours();
    
    
    if (hours >= 6 && hours < 12) {
      return 240 - ((hours - 6) * 30); // 240 -> 60
    } else if (hours >= 12 && hours < 18) {
      return 60 - ((hours - 12) * 10); // 60 -> 30
    } else if (hours >= 18 || hours < 6) {
      if (hours >= 18) {
        return 30 + ((hours - 18) * 7.5); // 30 -> 240 (via 0)
      } else {
        return 240 + (hours * 7.5); // 240 -> 30 (via 360)
      }
    }
    
    return 240; // Default to blue
  }

  private animate() {
    if (!this.isActive) return;
    
    for (const particle of this.particles) {
      this.updateParticle(particle);
    }
    
    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  private addParticleStyles() {
    const style = document.createElement("style");
    style.textContent = `
      #particle-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
      }
      
      .particle {
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
  }

  cleanup() {
    this.isActive = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    
    if (this.particleContainer && this.particleContainer.parentNode) {
      this.particleContainer.parentNode.removeChild(this.particleContainer);
    }
    
    this.particles = [];
  }
}

export const particleSystem = new ParticleSystem();