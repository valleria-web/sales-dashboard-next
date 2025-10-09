class Client {
  static currentId = 0;

  constructor(name, email) {
    this.id = (++Client.currentId).toString();
    this.name = name;
    this.email = email;
  }

  getData() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
    };
  }
}

export default Client;
