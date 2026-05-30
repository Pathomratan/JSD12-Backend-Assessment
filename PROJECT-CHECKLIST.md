# Project Checklist: Shopping Cart REST API

ใช้ไฟล์นี้เป็นเช็กลิสต์ระหว่างทำโปรเจ็กต์ Backend Assessment ด้วย Express.js

## สถานะตอนนี้

- [x] สร้าง `package.json` พร้อม script `dev`
- [x] ติดตั้ง Express แล้ว
- [x] สร้าง `index.js` สำหรับ Express API
- [x] สร้าง CRUD routes สำหรับ `/products`
- [x] แยก routes ไปไว้ใน `routes/products.js`
- [x] ใช้ `express.Router()`
- [x] แยก product data/model logic ไปไว้ใน `models/Product.js`
- [x] ใช้ `express.json()`
- [x] ใช้ in-memory array สำหรับเก็บ products
- [x] มี custom request logger middleware
- [x] มี error handling middleware ท้ายไฟล์
- [x] มี query string filter/sort ใน `GET /products`
- [x] สร้าง `requests.http` สำหรับทดสอบ API
- [x] สร้าง `my-understanding.md`
- [x] เพิ่ม MongoDB Atlas support ผ่าน `MONGODB_URI`
- [x] สร้าง `.env.example`
- [ ] ใส่ MongoDB Atlas URI จริงใน `.env` แล้วรันยืนยันว่า connected
- [ ] ตอบคำถามใน `my-understanding.md`
- [ ] อัด Loom video และใส่ link ใน `my-understanding.md`
- [ ] Push project ขึ้น public GitHub repository

## เป้าหมายของโปรเจ็กต์

สร้าง REST API สำหรับจัดการ `products` ของ shopping cart โดยต้องทำ CRUD ได้ครบ:

- [x] Create: เพิ่มสินค้าใหม่
- [x] Read: ดูสินค้าทั้งหมด และดูสินค้ารายตัว
- [x] Update: แก้ไขข้อมูลสินค้า
- [x] Delete: ลบสินค้า

## โครงสร้างไฟล์ขั้นต่ำ

- [x] สร้าง `package.json`
- [x] สร้าง `index.js`
- [x] มี `my-understanding.md`

โครงสร้างขั้นต่ำ:

```txt
your-project/
├── index.js
├── my-understanding.md
└── package.json
```

## Setup Project

- [x] รัน `npm init -y`
- [x] ติดตั้ง Express ด้วย `npm install express`
- [x] เพิ่ม script สำหรับรัน server ใน `package.json`

ตัวอย่าง:

```json
{
  "scripts": {
    "dev": "node --watch index.js"
  }
}
```

- [x] รัน server ด้วยคำสั่ง:

```bash
npm run dev
```

หรือ:

```bash
node --watch index.js
```

## Product Data

สินค้าแต่ละชิ้นต้องมี field อย่างน้อย:

- [x] `id` เป็น string และสร้างตอนเพิ่มสินค้า เช่น `String(Date.now())`
- [x] `name` เป็น string และจำเป็นต้องมี
- [x] `price` เป็น number และจำเป็นต้องมี
- [x] `quantity` เป็น number และถ้าไม่ได้ส่งมาให้ default เป็น `1`

ตัวอย่าง product:

```js
{
  id: "1710000000000",
  name: "Keyboard",
  price: 49.99,
  quantity: 1
}
```

## Core Requirements

- [x] สร้าง Express server และให้ server listen ที่ port เช่น `3000`
- [x] ใช้ `node --watch` เพื่อรัน server
- [x] ใช้ middleware `express.json()`
- [x] เก็บ products ไว้ใน array ใน memory
- [x] สร้าง custom middleware อย่างน้อย 1 ตัว เช่น request logger
- [x] สร้าง error handling middleware ไว้ท้ายสุดของ middleware chain
- [x] ส่ง error message ที่อ่านเข้าใจได้เมื่อเกิดปัญหา
- [x] ใช้ HTTP status codes ให้ถูกต้อง เช่น `200`, `201`, `400`, `404`

## Required Routes

### GET `/products`

- [x] คืนค่าสินค้าทั้งหมด
- [x] ใช้ status `200`
- [x] รองรับ query string อย่างน้อย 1 แบบ เช่น filter ด้วยชื่อสินค้า

ตัวอย่าง query:

```http
GET http://localhost:3000/products?name=keyboard
```

### GET `/products/:id`

- [x] ใช้ `req.params.id` เพื่อหา product
- [x] ถ้าเจอสินค้า ให้คืนสินค้าและ status `200`
- [x] ถ้าไม่เจอสินค้า ให้คืน error และ status `404`

ตัวอย่าง:

```http
GET http://localhost:3000/products/1710000000000
```

### POST `/products`

- [x] รับข้อมูลจาก `req.body`
- [x] ตรวจว่า `name` และ `price` ถูกส่งมาหรือไม่
- [x] ถ้า `quantity` ไม่ถูกส่งมา ให้ใช้ค่า default เป็น `1`
- [x] สร้าง `id` ใหม่ให้สินค้า
- [x] เพิ่มสินค้าเข้า array
- [x] คืนสินค้าที่สร้างใหม่พร้อม status `201`
- [x] ถ้าข้อมูลไม่ถูกต้อง ให้คืน status `400`

ตัวอย่าง:

```http
POST http://localhost:3000/products
Content-Type: application/json

{
  "name": "Keyboard",
  "price": 49.99,
  "quantity": 1
}
```

### PUT หรือ PATCH `/products/:id`

- [x] ใช้ `req.params.id` เพื่อหาสินค้าที่ต้องแก้ไข
- [x] รับข้อมูลใหม่จาก `req.body`
- [x] อัปเดตสินค้าใน array
- [x] ถ้าเจอสินค้า ให้คืนสินค้าที่แก้ไขแล้วและ status `200`
- [x] ถ้าไม่เจอสินค้า ให้คืน status `404`
- [x] ถ้าข้อมูลไม่ถูกต้อง ให้คืน status `400`

ตัวอย่าง:

```http
PATCH http://localhost:3000/products/1710000000000
Content-Type: application/json

{
  "price": 59.99
}
```

### DELETE `/products/:id`

- [x] ใช้ `req.params.id` เพื่อหาสินค้าที่ต้องลบ
- [x] ลบสินค้าออกจาก array
- [x] ถ้าลบสำเร็จ ให้คืนข้อความยืนยันและ status `200`
- [x] ถ้าไม่เจอสินค้า ให้คืน status `404`

ตัวอย่าง:

```http
DELETE http://localhost:3000/products/1710000000000
```

## requests.http สำหรับทดสอบ

- [x] สร้างไฟล์ `requests.http`
- [x] เพิ่ม request สำหรับทดสอบทุก route
- [ ] ทดสอบใน VS Code ด้วย REST Client extension

รายการที่ควรทดสอบ:

- [x] GET all products
- [x] GET product by id ที่มีอยู่จริง
- [x] GET product by id ที่ไม่มีอยู่จริง
- [x] POST product ที่ข้อมูลครบ
- [x] POST product ที่ข้อมูลไม่ครบ
- [x] PATCH หรือ PUT product ที่มีอยู่จริง
- [x] PATCH หรือ PUT product ที่ไม่มีอยู่จริง
- [x] DELETE product ที่มีอยู่จริง
- [x] DELETE product ที่ไม่มีอยู่จริง
- [x] GET products พร้อม query string

## Stretch Goals

ทำส่วนนี้ถ้าทำ core เสร็จและอธิบายได้มั่นใจแล้ว:

- [x] เพิ่มโค้ดเชื่อมต่อ MongoDB Atlas ผ่าน `MONGODB_URI` ใน `.env`
- [ ] ใส่ URI จริงและยืนยันข้อความ `Connected to MongoDB Atlas.`
- [x] บันทึก products ลง database จริงเมื่อมี `MONGODB_URI`
- [x] validate request data ให้ละเอียดขึ้น
- [x] แยก routes ไปไว้ใน `routes/products.js`
- [x] ใช้ `express.Router()`

โครงสร้างแบบ stretch:

```txt
your-project/
├── index.js
├── routes/
│   └── products.js
├── models/
│   └── Product.js
├── my-understanding.md
└── package.json
```

## Submission Checklist

- [ ] Push project ขึ้น GitHub
- [ ] ตั้ง GitHub repository เป็น public
- [ ] ใส่ GitHub repository link ใน Google Sheet
- [ ] ตอบคำถามทั้งหมดใน `my-understanding.md` ด้วยคำของตัวเอง
- [ ] อัด Loom video ไม่เกิน 5 นาที
- [ ] ตั้ง Loom sharing เป็น public หรือ anyone with the link
- [ ] ใส่ Loom link ไว้ด้านบนของ `my-understanding.md`
- [ ] Push update ล่าสุดขึ้น GitHub

## Loom Video Plan

ใช้โครงนี้ตอนอัดวิดีโอ:

- [ ] Demo route อย่างน้อย 1 route ด้วย REST Client ประมาณ 1 นาที
- [ ] อธิบาย server setup และ middleware ประมาณ 1 นาที
- [ ] อธิบาย routes และ CRUD logic ประมาณ 1.5 นาที
- [ ] อธิบาย error handling ประมาณ 30 วินาที
- [ ] เลือกคำถาม 1 ข้อ อ่านออกเสียง และตอบจากความเข้าใจ ประมาณ 1 นาที

คำถามที่เลือกตอบได้:

- [ ] What would break if you removed `express.json()` from your app?
- [ ] Explain what `req.params` is and give an example from your code.
- [ ] Why does a POST request return a 201 instead of a 200?
- [ ] What is middleware and why does order matter?
- [ ] Walk me through exactly what happens on the server when a DELETE request is received.

## Done Definition

โปรเจ็กต์พร้อมส่งเมื่อ:

- [x] Server รันได้ด้วย `node --watch index.js`
- [x] ทุก route ทำงานจริง
- [x] มี query string อย่างน้อย 1 แบบ
- [x] มี custom middleware
- [x] มี error handling middleware ท้ายไฟล์
- [x] ใช้ status code ถูกต้อง
- [x] ทดสอบผ่านด้วย `curl`
- [ ] ทดสอบผ่านด้วย REST Client หรือ Postman
- [ ] อธิบายโค้ดใน `my-understanding.md` ได้ด้วยคำของตัวเอง
- [ ] GitHub repo เป็น public
- [ ] Loom link อยู่ใน `my-understanding.md`
