export const adminProducts = [
  {
    id: 1,
    nama: "Rosewater Barrier Hydrating Serum",
    harga: 448000,
    stok: 14,
  },
  {
    id: 2,
    nama: "Velvet Petal Soft Matte Lip Tint",
    harga: 288000,
    stok: 9,
  },
  {
    id: 3,
    nama: "Cloud Whipped Gentle Milk Cleanser",
    harga: 352000,
    stok: 4,
  },
  {
    id: 4,
    nama: "Dewy Silk Cushion Foundation SPF 35",
    harga: 544000,
    stok: 11,
  },
  {
    id: 5,
    nama: "Peony Glow Cream Blush Stick",
    harga: 320000,
    stok: 3,
  },
  {
    id: 6,
    nama: "Ceramide Dew Daily Gel Moisturizer",
    harga: 416000,
    stok: 16,
  },
  {
    id: 7,
    nama: "Sheer Sun Silk Tone-Up Sunscreen",
    harga: 384000,
    stok: 0,
  },
  {
    id: 8,
    nama: "Soft Focus Translucent Setting Powder",
    harga: 400000,
    stok: 8,
  },
];

export function formatRupiah(nominal) {
  return `Rp ${new Intl.NumberFormat("id-ID").format(nominal)}`;
}
