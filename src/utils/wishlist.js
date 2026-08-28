// Mengambil daftar ID produk favorit
export const getWishlist = () => {
  const saved = localStorage.getItem("merlin_wishlist");
  return saved ? JSON.parse(saved) : [];
};

// Menambah / Menghapus ID produk dari wishlist
export const toggleWishlist = (productId) => {
  let wishlist = getWishlist();
  const index = wishlist.indexOf(productId);

  if (index > -1) {
    wishlist.splice(index, 1); // Hapus jika sudah ada
  } else {
    wishlist.push(productId); // Tambah jika belum ada
  }

  localStorage.setItem("merlin_wishlist", JSON.stringify(wishlist));
  
  // Kirim event agar Navbar langsung ter-update secara realtime
  window.dispatchEvent(new Event("wishlistUpdated"));
  return wishlist;
};