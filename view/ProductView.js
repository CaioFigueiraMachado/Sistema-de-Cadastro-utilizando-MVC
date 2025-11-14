// ProductView.js - minimal view
class ProductView {
  constructor(rootElement) {
    this.root = rootElement;
    this.form = this.root.querySelector('#product-form');
    this.listEl = this.root.querySelector('#product-list');
    this.messageEl = this.root.querySelector('#message');
  }

  bindSubmit(handler) {
    this.form.addEventListener('submit', event => {
      event.preventDefault();
      const formData = new FormData(this.form);
      const product = {
        name: (formData.get('name') || '').trim(),
        price: parseFloat(formData.get('price')) || 0,
        quantity: parseInt(formData.get('quantity'), 10) || 0,
        category: formData.get('category') || 'geral',
        description: (formData.get('description') || '').trim(),
      };
      handler(product);
    });
  }

  showMessage(text, timeout = 2000) {
    this.messageEl.textContent = text;
    if (timeout) setTimeout(() => { this.messageEl.textContent = ''; }, timeout);
  }

  clearForm() { this.form.reset(); }

  renderList(products) {
    this.listEl.innerHTML = '';
    if (!products.length) {
      this.listEl.innerHTML = '<li class="small-muted">Nenhum produto cadastrado.</li>';
      return;
    }
    for (const p of products) {
      const li = document.createElement('li');
      li.className = 'product-item';
      li.innerHTML = `
        <div>
          <div class="product-name">${escapeHtml(p.name)}</div>
          <div class="small-muted">${escapeHtml(p.description || '')}</div>
        </div>
        <div style="text-align:right">
          <div class="product-price">R$ ${Number(p.price).toFixed(2)}</div>
          <div class="small-muted">Qt: ${p.quantity}</div>
        </div>
      `;
      this.listEl.appendChild(li);
    }
  }
}

function escapeHtml(str){
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#39;');
}
