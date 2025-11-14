// ProductModel.js - muito simples: armazena produtos e notifica subscribers
class ProductModel {
  constructor() {
    this.products = [];
    this.subscribers = [];
    try {
      const raw = localStorage.getItem('products');
      if (raw) this.products = JSON.parse(raw);
    } catch (e) { /* ignora */ }
  }

  subscribe(fn) { this.subscribers.push(fn); }
  notify() { this.subscribers.forEach(fn => fn(this.products)); }

  addProduct(product) {
    const p = Object.assign({ id: Date.now() }, product);
    this.products.push(p);
    try { localStorage.setItem('products', JSON.stringify(this.products)); } catch (e) {}
    this.notify();
  }

  getAll() { return Array.from(this.products); }
}
