import { Dot } from "$src/components/dot";
import { El } from "$src/components/element";
import { Hand } from "$src/components/hand";

class CellComponent {
  private cellCache: Map<HTMLElement, HTMLElement[]> = new Map();

  create(index: number) {
    return El.create({ 
      type: "div", 
      classes: "cell", 
      data: { index },
      children: [Hand.create(), Hand.create(), Dot.create()]
    });
  }

  tick(cell: HTMLElement, rotation: number[]) {
    let children = this.cellCache.get(cell);
    
    if (!children) {
      children = El.children(cell);
      this.cellCache.set(cell, children);
    }
    
    children.slice(0, 2).forEach((hand, index) => {
      try {
        Hand.tick(hand, rotation[index]);
      } catch (error) {
        console.error(`Error updating hand ${index} in cell:`, error);
      }
    });
  }
  
  clearCache() {
    this.cellCache.clear();
  }
}

export const Cell = new CellComponent();