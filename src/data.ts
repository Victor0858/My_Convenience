import { Product } from './types';

export const products: Product[] = [
  {
    id: 'p1',
    name: '今晚煮飯包',
    description: '下班回家不想想要煮什麼？一包搞定今晚的晚餐！包含主食、醬料與配菜。',
    price: 499,
    imageUrl: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&q=80&w=800',
    features: ['精選白米/麵條', '百搭拌醬', '罐頭配菜', '快速上桌'],
  },
  {
    id: 'p2',
    name: '宵夜補貨包',
    description: '半夜肚子餓的最佳良伴，精選多款熱門零食與泡麵，滿足你的口腹之慾。',
    price: 399,
    imageUrl: 'https://images.unsplash.com/photo-1582401656496-9d75f95f9018?auto=format&fit=crop&q=80&w=800',
    features: ['熱銷泡麵', '休閒零食', '解渴飲品', '追劇必備'],
  },
  {
    id: 'p3',
    name: '家庭急用包',
    description: '居家必備的消耗品組合，一次補齊衛生紙、垃圾袋等日常必需品。',
    price: 899,
    imageUrl: 'https://images.unsplash.com/photo-1584824486509-112e4181ff6b?auto=format&fit=crop&q=80&w=800',
    features: ['抽取式衛生紙', '環保垃圾袋', '備用電池', '基礎急救用品'],
  },
  {
    id: 'p4',
    name: '辦公室補貨包',
    description: '提升工作效率的秘密武器！咖啡、茶包與小點心，為團隊補充能量。',
    price: 599,
    imageUrl: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=800',
    features: ['濾掛咖啡', '精選茶包', '提神小點', '盒裝面紙'],
  },
  {
    id: 'p5',
    name: '下雨天備品包',
    description: '突如其來的大雨也不怕，雨具與乾爽用品一次準備好。',
    price: 699,
    imageUrl: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=800',
    features: ['折疊傘', '輕便雨衣', '防水鞋套', '吸水毛巾'],
  },
];
