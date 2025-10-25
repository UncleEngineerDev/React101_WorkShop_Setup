# React 101 Workshop Setup

โปรเจกต์นี้คือชุดตั้งต้น (Ready for Use) สำหรับ WorkShop ใน Course React 101 สามารถ Clone หรือ Download ไปใช้งานได้ทันที

## ขั้นตอนการเริ่มใช้งาน
1. ติดตั้ง dependencies  
   ```bash
   npm install
   ```
2. Run
   ```bash
   npm run dev
   ```
   ค่าเริ่มต้นของ Vite จะเปิดที่ `http://localhost:5173/`


## ภาพรวมและเทคโนโลยีหลัก
- React Router (`createBrowserRouter`) สำหรับจัดการหน้าและ Layout
- Bootstrap 5 และ Font Awesome สำหรับ UI component เบื้องต้น
- Axios สำหรับเตรียมเชื่อมต่อ API ภายหลัง

## โครงสร้างโฟลเดอร์สำคัญ
```
src/
  components/        คอมโพเนนต์ย่อย เช่น Navbar
  layout/            Layout หลักของหน้า
  pages/             เพจหลัก (Home, Cart) และไฟล์กำหนดเส้นทาง Routes.jsx
```

## สิ่งที่ต้องเตรียมก่อนเริ่ม
- Node.js เวอร์ชัน 18 ขึ้นไป (แนะนำ LTS ล่าสุด)
- npm (มาพร้อม Node.js) หรือจะใช้ pnpm/yarn ก็ได้ตามสะดวก


## คำสั่ง npm ที่เตรียมไว้
- `npm run dev` – เปิดเซิร์ฟเวอร์สำหรับพัฒนา
- `npm run build` – สร้างไฟล์ production ในโฟลเดอร์ `dist`

## แนวทางใช้ในเวิร์กช็อป
- เพิ่มคอมโพเนนต์ใหม่ภายใต้ `src/components` แล้วนำไปใช้ในหน้า
- ขยายเส้นทางที่ `src/pages/Routes.jsx` เพื่อสร้างเพจใหม่สำหรับแบบฝึกหัด
- นำ Bootstrap utility class หรือ Font Awesome มาใช้ตกแต่ง UI
- ทดลองเชื่อมต่อ API ด้วย Axios (ภายในเวิร์กช็อปจะมี endpoint ให้ใช้)

## แหล่งอ้างอิงเพิ่มเติม
- [React Docs](https://react.dev/)
- [Vite Docs](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Bootstrap 5](https://getbootstrap.com/)
- [Font Awesome React](https://fontawesome.com/docs/web/use-with/react/)
