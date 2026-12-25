import { contact } from './contact.mjs';

export const siteConfig = {
  url: 'https://xfspvc.com',
  ...contact,
  whatsapp: '+8617751261024',
  wechat: 'L13450853338',
  contactName: 'Richard',
  email: 'aszzc@dotmail.com',
  businessHoursZh: '周一至周六 8:00–18:00',
  businessHoursEn: 'Monday–Saturday, 8:00–18:00 (China Standard Time)',
  companyZh: '佛山市三水湘发顺塑料有限公司',
  companyEn: 'Foshan Sanshui Xiangfa Shun Plastic Co., Ltd.',
} as const;
