import { Cell } from "$src/components/cell";
import { El } from "$src/components/element";

import { cell } from "$src/utilities/digit";

class DigitComponent {
  private digitCache: Map<HTMLElement, HTMLElement[]> = new Map();

  create(index: number) {
    const children = Array.from({ length: 24 }, (_, i) => Cell.create(i));

    return El.create({ 
      type: "div", 
      classes: "digit", 
      data: { index },
      children 
    });
  }

  tick(digit: HTMLElement, value: string) {
    let children = this.digitCache.get(digit);
    
    if (!children) {
      children = El.children(digit);
      this.digitCache.set(digit, children);
    }
    
    children.forEach((node, index) => {
      try {
        Cell.tick(node, cell(value, index));
      } catch (error) {
        console.error(`Error updating cell ${index} in digit:`, error);
      }
    });
  }
  
  clearCache() {
    this.digitCache.clear();
  }
}

export const Digit = new DigitComponent();