const db = {
  users: [
    {
      id: 1,
      name: 'Admin',
      email: 'admin_eda@eda.ru',
      password: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
      phone: '+7 900 000-00-01',
      role: 'admin',
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      name: 'Courier',
      email: 'courier_eda@eda.ru',
      password: '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
      phone: '+7 900 000-00-02',
      role: 'courier',
      created_at: new Date().toISOString()
    }
  ],
  products: [
    {
      id: 1,
      title: 'Пепперони',
      description: 'Острая пепперони, много сыра',
      price: 450,
      image_url: 'https://i.pinimg.com/1200x/c6/f0/64/c6f064ed1e92e2e864672f396b7fd8a7.jpg',
      is_active: true,
      created_at: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Чизбургер',
      description: 'Сочная котлета с сыром чеддер',
      price: 320,
      image_url: 'https://i.pinimg.com/736x/c9/c5/01/c9c5013a47c78dde12d22a8659cdb945.jpg',
      is_active: true,
      created_at: new Date().toISOString()
    },
    {
      id: 3,
      title: 'Роллы Филадельфия',
      description: 'Лосось, сливочный сыр, огурец',
      price: 590,
      image_url: 'https://i.pinimg.com/1200x/e6/ce/7a/e6ce7a51ea8b755c56d12e37a72e9cc5.jpg',
      is_active: true,
      created_at: new Date().toISOString()
    }
  ],
  orders: [],
  orderItems: [],
  tokens: [],
  nextUserId: 3,
  nextProductId: 4,
  nextOrderId: 1,
  nextOrderItemId: 1
};

module.exports = db;