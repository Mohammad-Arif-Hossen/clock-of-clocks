class HoverEffects {
  private hoverListeners: { mouseover: (e: Event) => void; mouseout: (e: Event) => void } | null = null;
  
  init() {
    this.addHoverListeners();
  }
  
  private addHoverListeners() {
    const mouseoverHandler = (e: Event) => {
      const target = e.target as HTMLElement;
      
      if (target.classList.contains('digit')) {
        this.onDigitHover(target);
      }
      
      if (target.classList.contains('cell')) {
        this.onCellHover(target);
      }
    };
    
    const mouseoutHandler = (e: Event) => {
      const target = e.target as HTMLElement;
      
      if (target.classList.contains('digit')) {
        this.onDigitMouseOut(target);
      }
      
      if (target.classList.contains('cell')) {
        this.onCellMouseOut(target);
      }
    };
    
    // Store the listeners for proper cleanup
    this.hoverListeners = { mouseover: mouseoverHandler, mouseout: mouseoutHandler };
    
    document.addEventListener('mouseover', mouseoverHandler);
    document.addEventListener('mouseout', mouseoutHandler);
  }
  
  private onDigitHover(digit: HTMLElement) {
    digit.style.transition = 'transform 0.3s ease, filter 0.3s ease';
    digit.style.filter = 'brightness(1.2)';
    
    setTimeout(() => {
      digit.style.transform = 'scale(1.03)';
    }, 50);
  }
  
  private onDigitMouseOut(digit: HTMLElement) {
    digit.style.transform = '';
    digit.style.filter = '';
  }
  
  private onCellHover(cell: HTMLElement) {
    const hands = cell.querySelectorAll('.hand');
    
    cell.style.transition = 'all 0.3s ease';
    cell.style.boxShadow = '0 0 15px oklch(70% 0.2 120)';
    cell.style.borderColor = 'oklch(60% 0.2 120)';
    
    hands.forEach((handElement, index) => {
      const hand = handElement as HTMLElement;
      setTimeout(() => {
        hand.style.transition = 'rotate 0.4s ease';
        const currentRotation = parseFloat(hand.style.rotate || '135');
        hand.style.rotate = `${currentRotation + 15}deg`;
      }, index * 50);
    });
    
    setTimeout(() => {
      cell.style.transform = 'scale(1.15)';
    }, 30);
  }
  
  private onCellMouseOut(cell: HTMLElement) {
    cell.style.boxShadow = '';
    cell.style.borderColor = '';
    cell.style.transform = '';
    
    const hands = cell.querySelectorAll('.hand');
    hands.forEach((handElement, index) => {
      const hand = handElement as HTMLElement;
      setTimeout(() => {
        hand.style.rotate = '';
      }, index * 30);
    });
  }
  
  cleanup() {
    if (this.hoverListeners) {
      document.removeEventListener('mouseover', this.hoverListeners.mouseover);
      document.removeEventListener('mouseout', this.hoverListeners.mouseout);
      this.hoverListeners = null;
    }
  }
}

export const hoverEffects = new HoverEffects();