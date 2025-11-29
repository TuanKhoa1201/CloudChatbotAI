require('dotenv').config(); // Load environment variables from .env file

const admin = require('firebase-admin');
const path = require('path');

// Sử dụng đường dẫn tuyệt đối tới tệp JSON tài khoản dịch vụ
const serviceAccount = path.join(__dirname, 'serviceAccountKey.json');

// Khởi tạo Firebase Admin với tệp JSON
admin.initializeApp({
  	credential: admin.credential.cert(serviceAccount),
  	databaseURL: "https://cloud-69b36.firebaseio.com" // Thay thế với URL Firebase của bạn
});

module.exports = admin; // Export firebase admin
