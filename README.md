# ShopAdmin - Hệ thống Quản lý Cửa hàng Full-stack

Dự án này là một ứng dụng quản lý cửa hàng bao gồm Backend (Node.js), Frontend Web (React) và Mobile App (Expo/React Native).

## 🚀 Cấu trúc dự án

Dự án được tổ chức theo cấu trúc mono-repo:

- `backend/`: API Server sử dụng Node.js, Express và MySQL (Sequelize).
- `frontend/`: Giao diện quản trị trên Web sử dụng React và Vite.
- `mobile/`: Ứng dụng di động cho khách hàng sử dụng Expo và React Native.

## 🛠 Công nghệ sử dụng

- **Backend**: Node.js, Express, Sequelize, MySQL, JWT, Swagger.
- **Frontend**: React, Vite, Axios, Lucide React.
- **Mobile**: React Native, Expo, React Navigation, Axios.

## 📦 Hướng dẫn cài đặt

### 1. Yêu cầu hệ thống
- Node.js (v18 trở lên)
- MySQL Server

### 2. Cài đặt Backend
```bash
cd backend
npm install
```
- Tạo file `.env` trong thư mục `backend` với các thông số:
```env
PORT=5000
DB_NAME=shop_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
JWT_SECRET=your_secret_key
```
- Chạy server:
```bash
npm start
```
- Tài liệu API (Swagger): Truy cập `http://localhost:5000/api-docs` sau khi chạy server.

### 3. Cài đặt Frontend
```bash
cd frontend
npm install
npm run dev
```
- Giao diện sẽ chạy tại: `http://localhost:5173`

### 4. Cài đặt Mobile
```bash
cd mobile
npm install
npx expo start
```
- Sử dụng ứng dụng **Expo Go** trên điện thoại để quét mã QR và trải nghiệm.

## 📝 Giấy phép
Dự án được phát triển cho mục đích học tập và quản lý nội bộ.
