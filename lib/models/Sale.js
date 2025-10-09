class Sale {
  constructor(products = [], client = null) {
    this.id = Date.now().toString();
    this.date = new Date().toISOString();
    this.products = products;
    this.client = client;
  }

  getTotal() {
    return this.products.reduce((total, product) => total + product.price, 0);
  }

  getData() {
    return {
      id: this.id,
      date: this.date,
      client: this.client.getData(),
      products: this.products.map(product => product.getData()),
      total: this.getTotal(),
    };
  }
}

export default Sale;
