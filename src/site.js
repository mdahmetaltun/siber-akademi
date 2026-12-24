/* Yayına özgü sabitler. CONTACT boşken `npm run release-check` yayını durdurur. */
export const SITE = 'https://cyberbiosecurity-portal.web.app';
export const CONTACT = 'aaltun@cumhuriyet.edu.tr';   /* veri silme, itiraz ve KVKK başvuruları için herkese açık e-posta */
export const VERIFY_PAGE = SITE + '/verify';
export const verifyUrl = code => `${SITE}/verify?kod=${encodeURIComponent(code)}`;
