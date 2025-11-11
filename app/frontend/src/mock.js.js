// Mock data for GameTop platform

export const popularGames = [
  {
    id: 'ml',
    name: 'Mobile Legends',
    publisher: 'Moonton',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    category: 'MOBA',
    popular: true
  },
  {
    id: 'ff',
    name: 'Free Fire',
    publisher: 'Garena',
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop',
    category: 'Battle Royale',
    popular: true
  },
  {
    id: 'pubg',
    name: 'PUBG Mobile',
    publisher: 'Tencent',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop',
    category: 'Battle Royale',
    popular: true
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    publisher: 'HoYoverse',
    image: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?w=400&h=300&fit=crop',
    category: 'RPG',
    popular: true
  },
  {
    id: 'codm',
    name: 'Call of Duty Mobile',
    publisher: 'Activision',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&h=300&fit=crop',
    category: 'FPS',
    popular: true
  },
  {
    id: 'hok',
    name: 'Honor of Kings',
    publisher: 'Tencent',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop',
    category: 'MOBA',
    popular: true
  },
  {
    id: 'valorant',
    name: 'Valorant',
    publisher: 'Riot Games',
    image: 'https://images.unsplash.com/photo-1592155931584-901ac15763e3?w=400&h=300&fit=crop',
    category: 'FPS',
    popular: false
  },
  {
    id: 'lol',
    name: 'League of Legends',
    publisher: 'Riot Games',
    image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=300&fit=crop',
    category: 'MOBA',
    popular: false
  }
];

export const denominations = {
  ml: [
    { id: 1, amount: 86, price: 20000, bonus: 0 },
    { id: 2, amount: 172, price: 40000, bonus: 0 },
    { id: 3, amount: 257, price: 60000, bonus: 0 },
    { id: 4, amount: 344, price: 80000, bonus: 0 },
    { id: 5, amount: 429, price: 100000, bonus: 0 },
    { id: 6, amount: 514, price: 120000, bonus: 10 },
    { id: 7, amount: 706, price: 160000, bonus: 20 },
    { id: 8, amount: 878, price: 200000, bonus: 30 },
    { id: 9, amount: 2195, price: 500000, bonus: 100 }
  ],
  ff: [
    { id: 1, amount: 50, price: 7000, bonus: 0 },
    { id: 2, amount: 100, price: 14000, bonus: 0 },
    { id: 3, amount: 140, price: 19000, bonus: 0 },
    { id: 4, amount: 210, price: 28000, bonus: 0 },
    { id: 5, amount: 355, price: 47000, bonus: 5 },
    { id: 6, amount: 720, price: 95000, bonus: 10 },
    { id: 7, amount: 1450, price: 190000, bonus: 20 },
    { id: 8, amount: 2180, price: 285000, bonus: 50 }
  ],
  pubg: [
    { id: 1, amount: 60, price: 15000, bonus: 0 },
    { id: 2, amount: 325, price: 75000, bonus: 0 },
    { id: 3, amount: 660, price: 150000, bonus: 10 },
    { id: 4, amount: 1800, price: 400000, bonus: 50 },
    { id: 5, amount: 3850, price: 850000, bonus: 150 }
  ],
  genshin: [
    { id: 1, amount: 60, price: 15000, bonus: 0 },
    { id: 2, amount: 330, price: 75000, bonus: 0 },
    { id: 3, amount: 1090, price: 250000, bonus: 110 },
    { id: 4, amount: 2240, price: 500000, bonus: 240 },
    { id: 5, amount: 3880, price: 850000, bonus: 440 }
  ],
  codm: [
    { id: 1, amount: 80, price: 15000, bonus: 0 },
    { id: 2, amount: 400, price: 75000, bonus: 0 },
    { id: 3, amount: 800, price: 150000, bonus: 0 },
    { id: 4, amount: 1600, price: 300000, bonus: 100 },
    { id: 5, amount: 4000, price: 750000, bonus: 300 }
  ],
  hok: [
    { id: 1, amount: 90, price: 20000, bonus: 0 },
    { id: 2, amount: 180, price: 40000, bonus: 0 },
    { id: 3, amount: 450, price: 100000, bonus: 0 },
    { id: 4, amount: 900, price: 200000, bonus: 50 },
    { id: 5, amount: 2250, price: 500000, bonus: 150 }
  ]
};

export const paymentMethods = [
  {
    id: 'ovo',
    name: 'OVO',
    type: 'e-wallet',
    icon: 'Wallet',
    fee: 0,
    active: true
  },
  {
    id: 'dana',
    name: 'DANA',
    type: 'e-wallet',
    icon: 'Wallet',
    fee: 0,
    active: true
  },
  {
    id: 'gopay',
    name: 'GoPay',
    type: 'e-wallet',
    icon: 'Wallet',
    fee: 0,
    active: true
  },
  {
    id: 'bca',
    name: 'BCA Virtual Account',
    type: 'bank',
    icon: 'Building2',
    fee: 1000,
    active: true
  },
  {
    id: 'mandiri',
    name: 'Mandiri Virtual Account',
    type: 'bank',
    icon: 'Building2',
    fee: 1000,
    active: true
  },
  {
    id: 'bni',
    name: 'BNI Virtual Account',
    type: 'bank',
    icon: 'Building2',
    fee: 1000,
    active: true
  },
  {
    id: 'indomaret',
    name: 'Indomaret',
    type: 'retail',
    icon: 'Store',
    fee: 2500,
    active: true
  },
  {
    id: 'alfamart',
    name: 'Alfamart',
    type: 'retail',
    icon: 'Store',
    fee: 2500,
    active: true
  }
];

export const promos = [
  {
    id: 1,
    title: 'Diskon 10% untuk Top-Up Mobile Legends',
    description: 'Gunakan kode MLBB10 untuk mendapatkan diskon',
    code: 'MLBB10',
    discount: 10,
    gameId: 'ml',
    validUntil: '2025-12-31'
  },
  {
    id: 2,
    title: 'Cashback 15% untuk Pembayaran OVO',
    description: 'Maksimal cashback Rp 25.000',
    code: 'OVO15',
    discount: 15,
    paymentMethod: 'ovo',
    validUntil: '2025-12-31'
  },
  {
    id: 3,
    title: 'Bonus Diamond Free Fire',
    description: 'Top-up minimal Rp 100.000 dapat bonus 50 diamond',
    code: 'FFBONUS',
    discount: 0,
    gameId: 'ff',
    validUntil: '2025-12-31'
  }
];

export const trustBadges = [
  { id: 1, name: 'Verified Partner', icon: 'ShieldCheck' },
  { id: 2, name: 'Secure Payment', icon: 'Lock' },
  { id: 3, name: 'Instant Delivery', icon: 'Zap' },
  { id: 4, name: '24/7 Support', icon: 'Headphones' }
];

// Simulate transaction processing
export const processTransaction = async (transactionData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const transactionId = 'TRX' + Date.now() + Math.floor(Math.random() * 1000);
      resolve({
        success: true,
        transactionId,
        status: 'pending',
        ...transactionData,
        createdAt: new Date().toISOString()
      });
    }, 2000);
  });
};

// Format currency to IDR
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};
