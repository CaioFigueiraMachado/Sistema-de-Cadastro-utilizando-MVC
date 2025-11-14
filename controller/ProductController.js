// ProductController.js - mínimo: valida e conecta View -> Model
class ProductController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.model.subscribe(products => this.view.renderList(products));
    this.view.bindSubmit(this.handleAddProduct.bind(this));
    this.view.renderList(this.model.getAll());
  }

  handleAddProduct(product) {
    if (!product.name) { this.view.showMessage('Nome obrigatório'); return; }
    if (product.price < 0 || product.quantity < 0) { this.view.showMessage('Valores negativos não permitidos'); return; }
    this.model.addProduct(product);
    this.view.showMessage('Produto cadastrado');
    this.view.clearForm();
  }
}
