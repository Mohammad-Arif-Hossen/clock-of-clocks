export type CreateElementProps = {
  type: string;
  id?: string;
  classes?: string;
  data?: Record<string, string | number>;
  children?: HTMLElement[];
}

export type GetElementProps = {
  id?: string;
  data?: {
    key: string;
    value: string | number;
  }
}

export type CustomNode<T = HTMLElement> = {
  element: T;
  children: HTMLElement[];
}

class ElementComponent {
  private elementCache: Map<string, HTMLElement> = new Map();
  private childrenCache: Map<HTMLElement, HTMLElement[]> = new Map();

  create(props: CreateElementProps) {
    const node = document.createElement(props.type);

    if (props.id) node.id = props.id;

    if (props.classes) node.classList.add(props.classes);

    if (props.data) {
      Object.entries(props.data).forEach(([key, value]) => {
        node.dataset[key] = value.toString();
      });
    }

    if (props.children) {
      props.children.forEach((child) => El.append(node, child));
    }

    if (props.id) {
      this.elementCache.set(`id:${props.id}`, node);
    }
    
    if (props.data) {
      Object.entries(props.data).forEach(([key, value]) => {
        this.elementCache.set(`data-${key}:${value}`, node);
      });
    }

    return node;
  }

  get<T extends HTMLElement>(props: GetElementProps): CustomNode<T> {
    let element: T | undefined;
    let cacheKey: string | undefined;

    if (props.id) {
      cacheKey = `id:${props.id}`;
      element = this.elementCache.get(cacheKey) as T;
      
      if (!element) {
        element = document.getElementById(props.id) as T;
        if (element) {
          this.elementCache.set(cacheKey, element);
        }
      }

      if (!element) throw new Error(`Element with id "${props.id}" not found`);
    }

    if (props.data && !element) {
      cacheKey = `data-${props.data.key}:${props.data.value}`;
      element = this.elementCache.get(cacheKey) as T;
      
      if (!element) {
        element = document.querySelector(`[data-${props.data.key}="${props.data.value}"]`) as T;
        if (element) {
          this.elementCache.set(cacheKey, element);
        }
      }

      if (!element) throw new Error(`Element with data-${props.data.key}="${props.data.value}" not found`);
    }

    if (!element) throw new Error("Id or data attribute required to find an element.");

    // Check if we have cached children
    let children = this.childrenCache.get(element);
    if (!children) {
      children = Array.from(element.childNodes) as HTMLElement[];
      this.childrenCache.set(element, children);
    }

    return {
      element,
      children
    };
  }

  append(node: HTMLElement | string, child: HTMLElement) {
    if (typeof node === "string") {
      const element = document.getElementById(node) as HTMLElement;
      element.appendChild(child);
      
      // Invalidate children cache for this element
      this.childrenCache.delete(element);
    }
    
    if (node instanceof HTMLElement) {
      node.appendChild(child);
      
      // Invalidate children cache for this element
      this.childrenCache.delete(node);
    }
  }

  children(node: HTMLElement) {
    // Check if we have cached children
    let children = this.childrenCache.get(node);
    if (!children) {
      children = Array.from(node.childNodes) as HTMLElement[];
      this.childrenCache.set(node, children);
    }
    return children;
  }
  
  clearCache() {
    this.elementCache.clear();
    this.childrenCache.clear();
  }
}

export const El = new ElementComponent();