import Printing from "./Printing/Printing";
import Tshirt from "./Tshirt/Tshirt";
import { tshirtProducts } from "../../data/products";

function Products() {
  return (
    <main>
      <Printing
        title="T-shirt printing made easy."
        description="Rancang desainmu sendiri, pilih ukuran kaos, lalu checkout sampai pembayaran dalam satu alur."
      />

      <Tshirt
        title="Our picks for you"
        description="Discover our selection of products designed for your comfort and style."
        products={tshirtProducts}
      />
    </main>
  );
}

export default Products;
