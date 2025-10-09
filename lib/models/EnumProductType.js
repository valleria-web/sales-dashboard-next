const EnumProductType = {
  LAPTOP: "Laptop",
  SMARTPHONE: "Smartphone",
  TSHIRT: "T-Shirt",
  EBOOK: "E-book",
  values: function () {
    return Object.values(this).filter(value => typeof value === "string");
  }
};

export default EnumProductType;
