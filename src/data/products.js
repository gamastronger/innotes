import tshirt1 from "../assets/images/grid1.png";
import tshirt2 from "../assets/images/grid2.png";
import tshirt3 from "../assets/images/grid3.png";
import tshirt4 from "../assets/images/grid4.png";

export const tshirtProducts = [
  {
    id: 1,
    name: "Premium T-Shirt",
    price: 90000,
    image: tshirt1,
    description: "Bahan cotton combed 30s, nyaman untuk daily wear.",
  },
  {
    id: 2,
    name: "Premium T-Shirt + Design",
    price: 130000,
    image: tshirt2,
    description: "Paket premium dengan kualitas print lebih detail.",
  },
  {
    id: 3,
    name: "Short Sleeve T-Shirt for Kids",
    price: 50000,
    image: tshirt3,
    description: "Kaos anak yang ringan, lembut, dan cepat menyerap keringat.",
  },
  {
    id: 4,
    name: "Youth Short Sleeve Tee",
    price: 80000,
    image: tshirt4,
    description: "Potongan modern untuk remaja dengan bahan tahan lama.",
  },
];

export const tshirtSizeChart = [
  { size: "S", chest: 48, length: 68, printWidth: 26, printHeight: 34 },
  { size: "M", chest: 51, length: 70, printWidth: 28, printHeight: 36 },
  { size: "L", chest: 54, length: 73, printWidth: 30, printHeight: 38 },
  { size: "XL", chest: 57, length: 75, printWidth: 32, printHeight: 40 },
  { size: "XXL", chest: 60, length: 78, printWidth: 34, printHeight: 42 },
];

export const printMethods = [
  {
    id: "dtg",
    label: "DTG Print",
    description: "Warna detail, cocok untuk desain kompleks.",
    surcharge: 25000,
  },
  {
    id: "sablon",
    label: "Sablon Manual",
    description: "Biaya hemat untuk desain solid.",
    surcharge: 18000,
  },
  {
    id: "polyflex",
    label: "Polyflex",
    description: "Tahan lama untuk lettering dan logo.",
    surcharge: 22000,
  },
];
