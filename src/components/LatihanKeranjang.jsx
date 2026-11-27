
import { useState, useEffect } from 'react';

export const LatihanKeranjang = () => {
    const[cartCount, setCartCount] = useState (0);

    useEffect(() => { 
  const previousTitle = document.title;
  document.title = `Keranjang (${cartCount})`;
  return () => {
    document.title = previousTitle;
  };
}, [cartCount]);


  return   (
    <div>
        <p>Jumlah Barang : {cartCount}</p>
      <button
        type="button"
        aria-label="Tambah barang"
        onClick={() => setCartCount((prev) => prev + 1)}
      >
        +
      </button>

      <button
        type="button"
        aria-label="Kurang barang"
        disabled={cartCount === 0}
        onClick={() => setCartCount((prev) => Math.max(0, prev - 1))}
      >
        -
      </button>

    </div>
  );
}