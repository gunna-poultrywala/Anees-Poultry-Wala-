ANEES POULTRY WALA — PWA STARTER

اہم: یہ فائلیں App کا ابتدائی ورژن ہیں۔ آن لائن Login اور Cloud Database چلانے کے لیے آپ کے اپنے Firebase project کی Web App configuration درکار ہے۔

1) Firebase Console میں Project بنائیں۔
2) Authentication > Sign-in method میں Email/Password فعال کریں۔
3) Firestore Database بنائیں۔
4) Firestore Rules میں اس ZIP کی firestore.rules والی rules لگائیں۔
5) Project settings > Your apps > Web app سے config کاپی کریں۔
6) firebase-config.js میں PASTE_ والی values بدلیں۔
7) ان فائلوں کو HTTPS hosting پر publish کریں (مثلاً GitHub Pages)۔
8) موبائل Chrome میں URL کھولیں > menu > Add to Home screen۔

خصوصیات:
- Email/password signup اور login
- ہر account کے لیے الگ private data path
- Shed/flock setup
- Daily mortality/feed/weight/sold entry
- Closing birds اور FCR calculation
- Daily records اور CSV export
- Health/medicine/vaccine log
- Expense register

Security:
Firestore rules ہر user کو صرف users/{اپنی UID}/... کے اندر ڈیٹا پڑھنے/لکھنے دیتی ہیں۔
Firebase config میں API key public client config ہوتی ہے؛ اصل حفاظت Firestore Rules ہیں۔
Admin/role management ابھی شامل نہیں۔ فی الحال ہر نیا user اپنا الگ account/data رکھتا ہے۔
