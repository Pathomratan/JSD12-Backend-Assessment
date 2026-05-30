# My Understanding

## Submission Links

**Loom Video (must be set to public - anyone with the link):**
[paste your Loom video URL here]

---

## Questions

Answer each question in your own words. There are no trick questions.

The goal is not a perfect answer - it is an honest one. Write as if you are explaining to a friend who has never used Express. Completing this will prepare you for your video walkthrough.

Do not copy from documentation, your code comments, or AI output. If you are unsure about something, write what you do understand and note where the gap is.

---

**1. What does each HTTP method in your API mean - GET, POST, PUT or PATCH, and DELETE? Why do we use different methods instead of just using POST for everything?**

*Your answer:* GET ใช้ในการเรียกดูข้อมูลใน DataBase เท่านั้น
               POST ใช้ในการสร้างข้อมูลเพิ่มเข้าไปใน DataBase 
               PUT  ใช้ในการแก้ไขแทนที่ข้อมูลเดิมใน DataBase ด้วยข้อมูลที่ใส่ลงไป  
               PATCH ใช้ในการแก้ไขแทนที่เฉพาะข้อมูลบางส่วนที่ใส่ลงไปใน DataBase เท่านั้น
               DELETE ใช้ในการลบข้อมูลใน DataBase
 ทำไมไม่ใช้ POST อย่างเดียว เพราะหากใช้แค่ POST จะทำให้เกิดความสับสน ในคำสั่ง จึงแยกเพื่อให้สื่อสารเข้าใจง่ายและเป็นสากล (Semantic & Readability)
---

**2. What is `express.json()` and what would happen if you left it out?**

*Your answer:* คือ Middleware ที่ทำหน้าที่แปลข้อมูลประเภท JSON ที่ส่งมาจาก Client ให้กลายเป็น Object ที่ภาษา JavaScript อ่านเข้าใจง่าย ๆ หากไม่มี Server ของคุณจะยังได้รับ Request จาก Client ตามปกติครับ แต่ระบบจะไม่รู้วิธีอ่านข้อมูลในตัว Request ก็จะไม่สามารถอ่านได้แล้วทำให้เครื่องไม่สามารถทำงานได้

---

**3. What is the difference between `req.body`, `req.params`, and `req.query`? Give a real example from your API for each one.**

*Your answer:* req.body ใช้ส่งข้อมูลชุดใหญ่ หรือข้อมูลสำคัญเพื่อสร้าง/แก้ไข ที่อยู่ใน Body (มองไม่เห็นบน URL) 
req.params ใช้เจาะจงตัวข้อมูล (เช่น ID) ที่อยู่ใน Path ของ URL  
req.query ใช้กรอง, ค้นหา, แบ่งหน้า ข้อมูลอยู่หลัง ? บน URL

---

**4. What are HTTP status codes? List every status code you used in your API and explain why you chose it for that situation.**

*Your answer:* ใช้บอกสถานะต่างๆ ที่ server ส่งกลับมาให้ทาง Frontend ได้รับทราบโดยจะแบ่งสถานะได้ดังนี้
สถานะ2xx (Success) 200 OK คำขอทั่วไปที่ทำงานสำเร็จและส่งข้อมูลกลับไป มักใช้คู่กับ GET (เวลาดึงข้อมูลสำเร็จ) หรือ PUT/PATCH (เวลาอัปเดตข้อมูลสำเร็จ)
สถานะ4xx (Client Error) 404 Not Found "หาไม่เจอ" ไม่พบ URL นี้ หรือไม่พบข้อมูลชิ้นนี้ในระบบ
สถานะ5xx (Server Error) 500 Internal Server Error ไม่สามารถเชื่อมต่อServer ดึงฐานข้อมูลไม่ได้

---

**5. What is middleware? Describe what it does in your own words and give one example from your code.**

*Your answer:* เป็นฟังก์ชั่นใช้สำหรับคัดกรอง ระหว่างทางที่คำขอ (Request) จากหน้าบ้านเดินทางมาถึงฟังก์ชันหลัก (Route Handler) ที่ทำหน้าที่ประมวลผลปลายทาง เช่น createError ให้แสดงว่า 404 Route ที่ Method, Url ไม่พบข้อมูล

---

**6. Why does the order of middleware matter in Express? What could go wrong if it were in the wrong order?**

*Your answer:* ลำดับการวาง Middleware มีความสำคัญมหาศาล (Order Matters) เพราะ Express จะประมวลผลโค้ดจาก บนลงล่าง (Top-to-Bottom) และทำงานเป็นทอด ๆ ตามลำดับที่เราเขียนไว้ในไฟล์
ถ้าเรียงลำดับ Middleware ผิด เช่น วางด่านเช็ก Token (Auth) ไว้หลัง Route Handler คนเรียกจะได้ข้อมูลลับกลับไปทันที

---

**7. Walk through what happens on the server, step by step, when a POST request is sent to `/products`.**

*Your answer:* เมื่อมี POST Request ส่งมาที่ /products ฝั่ง Express.js Server จะมีการประมวลผลตามลำดับขั้นตอน จากบนลงล่าง แบบทีละสเต็ปอย่างเป็นระบบ
- Request เดินทางมาถึง Server port 3000 ที่สร้างขึ้น
- ผ่านด่าน Global Middleware (เตรียมพร้อมข้อมูล) ตรวจสอบว่าโดเมนของ Frontend ที่ส่งมา ได้รับอนุญาตให้เข้าถึง API นี้หรือไม่
- จับคู่เส้นทาง (Route Matching) เมื่อเจอจะส่ง Request นี้เข้าสู่ฟังก์ชันจัดการหลัก (Route Handler) ทันที
- ตรวจสอบความถูกต้องของข้อมูล (Validation & Business Logic) Route Handler จะเช็กความเรียบร้อยก่อนบันทึก
- ติดต่อฐานข้อมูล (Database Interaction) เพื่อบันทึกข้อมูล

---

**8. What is CRUD? Map each operation to the HTTP method and route you used in your API.**

*Your answer:* CRUD ย่อมาจาก Create, Read, Update, Delete ใช้เป็นคำสั่งที่ติดต่อระหว่าง frontend กับ Server
Create (สร้างข้อมูลใหม่) เพิ่มสินค้าชิ้นใหม่เข้าระบบ
Read (ดึง/อ่านข้อมูล) ดึงรายการสินค้าทั้งหมดมาโชว์
Update (แก้ไขข้อมูลที่มีอยู่แล้ว) แก้ไขราคา หรือจำนวนสต็อกสินค้า
Delete (ลบข้อมูล) ลบสินค้านั้นออกจากระบบถาวร

---

**9. How does your API respond when something goes wrong - for example, when a product with a given ID does not exist?**

*Your answer:* จะค้นหาข้อมูลใน DB ผ่าน findProductById หากไม่เจอข้อมูล ก็จะส่ง error 404 กลับมายัง Cliant ผ่านทาง API

---

**10. What was the hardest part of building this API and what did you do to get past it?**

*Your answer:* การทำให้ API จัดการ error และเชื่อมต่อกับ Database ได้ โดยระบบใช้งานได้ปกติ 
