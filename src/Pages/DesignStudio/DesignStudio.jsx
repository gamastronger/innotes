import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addCustomItem } from "../../store/cartSlice";
import {
  printMethods,
  tshirtProducts,
  tshirtSizeChart,
} from "../../data/products";
import { formatRupiah } from "../../utils/currency";
import "./DesignStudio.css";

function DesignStudio() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const product = useMemo(
    () =>
      tshirtProducts.find((entry) => String(entry.id) === String(productId)),
    [productId],
  );

  const [selectedSize, setSelectedSize] = useState("M");
  const [shirtColor, setShirtColor] = useState("Putih");
  const [selectedMethod, setSelectedMethod] = useState("dtg");
  const [quantity, setQuantity] = useState(1);
  const [designText, setDesignText] = useState("INNOTEES");
  const [designTextColor, setDesignTextColor] = useState("#111111");
  const [designScale, setDesignScale] = useState(100);
  const [brushColor, setBrushColor] = useState("#111111");
  const [brushSize, setBrushSize] = useState(6);
  const [uploadedImage, setUploadedImage] = useState("");
  const [drawingDataUrl, setDrawingDataUrl] = useState("");

  const selectedSizeData = useMemo(
    () =>
      tshirtSizeChart.find((entry) => entry.size === selectedSize) ||
      tshirtSizeChart[1],
    [selectedSize],
  );

  const selectedMethodData = useMemo(
    () =>
      printMethods.find((entry) => entry.id === selectedMethod) ||
      printMethods[0],
    [selectedMethod],
  );

  const unitPrice =
    (product?.price || 0) + (selectedMethodData?.surcharge || 0);
  const subtotal = unitPrice * quantity;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  if (!product) {
    return (
      <section className="studio-page">
        <div className="studio-card">
          <h2>Produk tidak ditemukan</h2>
          <p>Silakan kembali ke katalog untuk memilih produk yang tersedia.</p>
          <Link to="/products" className="studio-link-back">
            Kembali ke Produk
          </Link>
        </div>
      </section>
    );
  }

  const getCanvasPosition = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = event.touches?.[0]?.clientX ?? event.clientX;
    const clientY = event.touches?.[0]?.clientY ?? event.clientY;

    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const startDraw = (event) => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const { x, y } = getCanvasPosition(event);

    context.beginPath();
    context.moveTo(x, y);
    context.strokeStyle = brushColor;
    context.lineWidth = brushSize;
    context.lineCap = "round";

    setIsDrawing(true);
  };

  const draw = (event) => {
    if (!isDrawing) {
      return;
    }

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const { x, y } = getCanvasPosition(event);

    context.lineTo(x, y);
    context.stroke();
  };

  const stopDraw = () => {
    if (!isDrawing) {
      return;
    }

    setIsDrawing(false);
    setDrawingDataUrl(canvasRef.current.toDataURL("image/png"));
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    setDrawingDataUrl("");
  };

  const handleUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setUploadedImage(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const handleAddToCart = () => {
    dispatch(
      addCustomItem({
        productId: product.id,
        name: product.name,
        image: product.image,
        size: selectedSize,
        shirtColor,
        printMethod: selectedMethodData.label,
        designText,
        designTextColor,
        designScale,
        drawingDataUrl,
        uploadedImage,
        quantity,
        unitPrice,
        printArea: {
          width: selectedSizeData.printWidth,
          height: selectedSizeData.printHeight,
        },
      }),
    );

    navigate("/cart");
  };

  return (
    <section className="studio-page">
      <div className="studio-layout">
        <article className="studio-control">
          <h1>Design Studio Kaos</h1>
          <p>
            Sesuaikan ukuran kaos dan area cetak agar desainmu proporsional
            sebelum checkout.
          </p>

          <div className="studio-group">
            <label htmlFor="size">Ukuran Kaos</label>
            <select
              id="size"
              value={selectedSize}
              onChange={(event) => setSelectedSize(event.target.value)}
            >
              {tshirtSizeChart.map((entry) => (
                <option key={entry.size} value={entry.size}>
                  {entry.size} - Dada {entry.chest} cm, Panjang {entry.length}{" "}
                  cm
                </option>
              ))}
            </select>
            <small>
              Area desain size {selectedSize}: {selectedSizeData.printWidth} x{" "}
              {selectedSizeData.printHeight} cm
            </small>
          </div>

          <div className="studio-group">
            <label htmlFor="shirt-color">Warna Kaos</label>
            <select
              id="shirt-color"
              value={shirtColor}
              onChange={(event) => setShirtColor(event.target.value)}
            >
              <option>Putih</option>
              <option>Hitam</option>
              <option>Navy</option>
              <option>Abu-abu</option>
            </select>
          </div>

          <div className="studio-group">
            <label htmlFor="method">Metode Print</label>
            <select
              id="method"
              value={selectedMethod}
              onChange={(event) => setSelectedMethod(event.target.value)}
            >
              {printMethods.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.label} (+{formatRupiah(entry.surcharge)})
                </option>
              ))}
            </select>
            <small>{selectedMethodData.description}</small>
          </div>

          <div className="studio-group">
            <label htmlFor="design-text">Teks Desain</label>
            <input
              id="design-text"
              value={designText}
              onChange={(event) => setDesignText(event.target.value)}
              placeholder="Contoh: CREATIVE CLUB"
            />
          </div>

          <div className="studio-inline-group">
            <div className="studio-group">
              <label htmlFor="text-color">Warna Teks</label>
              <input
                id="text-color"
                type="color"
                value={designTextColor}
                onChange={(event) => setDesignTextColor(event.target.value)}
              />
            </div>

            <div className="studio-group">
              <label htmlFor="scale">Skala Desain ({designScale}%)</label>
              <input
                id="scale"
                type="range"
                min="60"
                max="140"
                value={designScale}
                onChange={(event) => setDesignScale(Number(event.target.value))}
              />
            </div>
          </div>

          <div className="studio-group">
            <label htmlFor="upload">Upload Gambar (opsional)</label>
            <input
              id="upload"
              type="file"
              accept="image/*"
              onChange={handleUpload}
            />
          </div>

          <div className="studio-group">
            <label>Menu Menggambar</label>
            <div className="draw-config">
              <input
                type="color"
                value={brushColor}
                onChange={(event) => setBrushColor(event.target.value)}
              />
              <input
                type="range"
                min="2"
                max="20"
                value={brushSize}
                onChange={(event) => setBrushSize(Number(event.target.value))}
              />
              <button type="button" onClick={clearCanvas}>
                Hapus Gambar
              </button>
            </div>
            <canvas
              ref={canvasRef}
              width={560}
              height={560}
              className="draw-canvas"
              onMouseDown={startDraw}
              onMouseMove={draw}
              onMouseUp={stopDraw}
              onMouseLeave={stopDraw}
              onTouchStart={startDraw}
              onTouchMove={draw}
              onTouchEnd={stopDraw}
            />
          </div>

          <div className="studio-inline-group">
            <div className="studio-group">
              <label htmlFor="qty">Qty</label>
              <input
                id="qty"
                type="number"
                min="1"
                max="50"
                value={quantity}
                onChange={(event) =>
                  setQuantity(Math.max(1, Number(event.target.value) || 1))
                }
              />
            </div>
            <div className="studio-price-box">
              <span>Harga/pcs</span>
              <strong>{formatRupiah(unitPrice)}</strong>
              <span>Total {formatRupiah(subtotal)}</span>
            </div>
          </div>

          <button
            type="button"
            className="studio-submit"
            onClick={handleAddToCart}
          >
            Simpan Desain & Lanjut ke Cart
          </button>
        </article>

        <aside className="studio-preview-panel">
          <h2>{product.name}</h2>
          <p>{formatRupiah(product.price)} + custom print</p>

          <div
            className={`shirt-preview color-${shirtColor.toLowerCase().replace(/[^a-z]+/g, "")}`}
          >
            <div
              className="print-area"
              style={{ transform: `scale(${designScale / 100})` }}
              title={`Area ${selectedSizeData.printWidth} x ${selectedSizeData.printHeight} cm`}
            >
              {uploadedImage ? (
                <img
                  src={uploadedImage}
                  alt="uploaded design"
                  className="design-image"
                />
              ) : null}
              {drawingDataUrl ? (
                <img
                  src={drawingDataUrl}
                  alt="drawing design"
                  className="design-drawing"
                />
              ) : null}
              <p style={{ color: designTextColor }}>{designText}</p>
            </div>
          </div>

          <table className="size-table">
            <thead>
              <tr>
                <th>Size</th>
                <th>Dada (cm)</th>
                <th>Panjang (cm)</th>
                <th>Area Print (cm)</th>
              </tr>
            </thead>
            <tbody>
              {tshirtSizeChart.map((entry) => (
                <tr
                  key={entry.size}
                  className={entry.size === selectedSize ? "active-size" : ""}
                >
                  <td>{entry.size}</td>
                  <td>{entry.chest}</td>
                  <td>{entry.length}</td>
                  <td>
                    {entry.printWidth} x {entry.printHeight}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </aside>
      </div>
    </section>
  );
}

export default DesignStudio;
