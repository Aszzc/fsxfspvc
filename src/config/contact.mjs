// Shared by Astro, the browser assistant and the support API.
const phone = '+86 134 5085 3338';
const phoneInternational = phone.replaceAll(' ', '');
const streetZh = '裕曦工业园 A 栋 1 楼';
const streetEn = '1st Floor, Building A, Yuxi Industrial Park';

export const contact = {
  phone,
  phoneInternational,
  phoneHref: 'tel:' + phoneInternational,
  streetZh,
  streetEn,
  addressZh: '广东省佛山市三水区' + streetZh,
  addressEn: streetEn + ', Sanshui District, Foshan, Guangdong, China',
};
