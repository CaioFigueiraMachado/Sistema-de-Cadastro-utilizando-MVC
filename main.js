// main.js - inicializa o MVC
document.addEventListener('DOMContentLoaded', () => {
  const model = new ProductModel();
  const view = new ProductView(document);
  const controller = new ProductController(model, view);
});
