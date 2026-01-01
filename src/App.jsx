import React from "react";

class Product extends React.Component {
  constructor(props) {
    super(props);
    this.state = {productItem: "Beras"};
  }

  changeProduct = () => {
    this.setState ({
      productItem: "Minyak",
    });
  };

  render(){
    return(
      <div>
        <h2>Produk Pilihan:</h2>
        <p>{this.state.productItem}</p>
        <button onClick={this.changeProduct}>Ubah Produk</button>
      </div>
    );
  }
}

export default Product;