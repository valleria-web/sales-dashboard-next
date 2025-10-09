class Product {
  static currentId = 0;

  constructor(type, name, price) {
    this.id = (++Product.currentId).toString();
    this.type = type;
    this.name = name;
    this.price = price;
  }

  getData() {
    return {
      id: this.id,
      type: this.type,
      name: this.name,
      price: this.price,
    };
  }
}

export default Product;
