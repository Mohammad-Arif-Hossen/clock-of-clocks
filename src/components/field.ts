import { Digit } from "$src/components/digit";
import { El } from "$src/components/element";

class FieldComponent {
  private fieldCache: Map<string, { element: HTMLElement, children: HTMLElement[] }> = new Map();

  create(field: string) {
    return El.create({ 
      type: "div", 
      classes: "pair", 
      data: { field },
      children: [Digit.create(0), Digit.create(1)]
    });
  }

  tick(name: string, value: string) {
    let fieldData = this.fieldCache.get(name);
    
    if (!fieldData) {
      const result = El.get({ data: { key: "field", value: name } });
      fieldData = { element: result.element, children: result.children };
      this.fieldCache.set(name, fieldData);
    }
    
    fieldData.children.forEach((digit, index) => {
      try {
        Digit.tick(digit, value[index]);
      } catch (error) {
        console.error(`Error updating digit ${index} in field ${name}:`, error);
      }
    });
  }
  
  clearCache() {
    this.fieldCache.clear();
  }
}

export const Field = new FieldComponent();