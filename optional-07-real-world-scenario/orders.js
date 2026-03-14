/**
 * Fungsi untuk menghasilkan ID unik.
 * Digunakan untuk mengisi property 'id' pada setiap pesanan baru.
 */
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}

// TODO: buatlah variabel yang menampung data orders
// Kita menggunakan 'let' karena isi array akan dimodifikasi melalui fungsi-fungsi di bawah.
export let orders = [];

// TODO: selesaikan fungsi addOrder
export function addOrder(customerName, items) {
  // Menghitung total harga dari array items menggunakan method reduce
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  
  const newOrder = {
    id: generateUniqueId(),
    customerName: customerName,
    items: items,
    totalPrice: totalPrice,
    status: 'Menunggu' // Status default sesuai instruksi
  };

  orders.push(newOrder);
}

// TODO: selesaikan fungsi updateOrderStatus
export function updateOrderStatus(orderId, status) {
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = status;
  } else {
    console.error(`Pesanan dengan ID ${orderId} tidak ditemukan.`);
  }
}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
export function calculateTotalRevenue() {
  return orders
    .filter(order => order.status === 'Selesai')
    .reduce((total, order) => total + order.totalPrice, 0);
}

// TODO: selesaikan fungsi deleteOrder
export function deleteOrder(orderId) {
  // Kita melakukan re-assignment pada variabel orders untuk menghapus item
  const index = orders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    orders.splice(index, 1);
  } else {
    console.error(`Gagal menghapus: ID ${orderId} tidak ditemukan.`);
  }
}