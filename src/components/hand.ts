import { El } from "$src/components/element";

class HandComponent {
  create() {
    return El.create({ type: "div", classes: "hand" });
  }

  tick(hand: HTMLElement, rotation: number) {
    const currentRotation = hand.style.rotate ? 
      parseFloat(hand.style.rotate.replace('deg', '')) : 135;
    
    let rotationDiff = Math.abs(rotation - currentRotation);
    
    if (rotationDiff > 180) {
      rotationDiff = 360 - rotationDiff;
    }
    
    hand.classList.remove('fast', 'medium', 'slow');
    
    if (rotationDiff < 30) {
      hand.classList.add('fast');
    } else if (rotationDiff < 90) {
      hand.classList.add('medium');
    } else {
      hand.classList.add('slow');
    }
    
    hand.style.rotate = `${rotation}deg`;
  }
}

export const Hand = new HandComponent();