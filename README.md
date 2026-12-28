# Nattapong Nakaom — Developer Portfolio

เว็บพอร์ตโฟลิโอส่วนตัว พัฒนาด้วย **Astro 7**, **TypeScript** และ **Tailwind CSS** เน้นความเร็วสูงแบบ Static Site Generation (SSG) หน้าแรกเป็นคอลัมน์เดียวแบบ modern minimal เปิดเป็นโหมดสว่างก่อน และสลับโหมดมืดได้

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/home-dark.webp">
  <img src="docs/images/home-light.webp" alt="หน้าแรกของเว็บ แสดงชื่อ นัฐพงษ์ นาคอ่วม ตำแหน่ง Full-Stack Developer และปุ่มส่งอีเมลกับ GitHub" width="100%">
</picture>

---

## จุดเด่นของโปรเจกต์ (Key Features)

- **Fast & Lightweight (SSG):** ทำงานแบบ Static 100% โหลดเร็ว ไม่มี JavaScript ที่ไม่จำเป็น
- **Single Column:** หน้าแรกอ่านเหมือนเรซูเม่ กดชื่อผลงานเพื่อเปิดภาพและลิงก์ในหน้าเดิม ใช้ `<details>` ของเบราว์เซอร์โดยไม่พึ่ง JavaScript
- **หน้ารายละเอียดผลงาน:** ผลงานเด่น 4 งานมีหน้าของตัวเอง เขียนด้วย Markdown
- **GitHub API Integration:** ดึงจำนวน Stars ตอน Build มาแสดงในหน้ารายละเอียดเมื่อมีมากกว่า 0
- **Certificate Viewer:** ดูเกียรติบัตรขนาดใหญ่ รองรับคีย์บอร์ดและปัดจอมือถือ
- **Design System:** สี ตัวอักษร และกติกาการออกแบบอยู่ใน `DESIGN.md`

---

## เทคโนโลยีที่ใช้ (Tech Stack)

- **Framework:** [Astro 7](https://astro.build)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Vanilla CSS Variables
- **Icons:** Custom SVG Components (`Icon.astro`, `TechIcon.astro`)
- **Content:** Astro Content Collections (Markdown)

---

## โครงสร้างโปรเจกต์ (Project Structure)

```text
my-profile/
├── public/                  # favicon, og-image, sitemap
├── src/
│   ├── assets/
│   │   ├── certificates/    # รูปเกียรติบัตรต้นฉบับ (ย่อเป็น WebP ตอนบิลด์)
│   │   ├── hero/            # ภาพพื้นหลังส่วนแนะนำตัว (CC0)
│   │   └── projects/        # ภาพหน้าจอผลงาน
│   ├── components/          # Reusable Astro Components
│   │   ├── CertificateModal.astro  # หน้าต่างดูเกียรติบัตร
│   │   ├── Icon.astro              # ไอคอนทั่วไป (ลูกศร, กากบาท, ดาว, ฯลฯ)
│   │   ├── ProjectRow.astro        # แถวผลงานที่กดเปิดได้บนหน้าแรก
│   │   ├── TechIcon.astro          # โลโก้เทคโนโลยี (Astro, React, Python, ฯลฯ)
│   │   ├── TechList.astro          # รายการเทคโนโลยีพร้อมโลโก้
│   │   └── ThemeToggle.astro       # ปุ่มสลับโหมด Dark/Light
│   ├── content/
│   │   └── projects/        # ข้อมูลผลงานแต่ละชิ้นในรูปแบบ Markdown (.md)
│   ├── data/
│   │   └── profile.ts       # ข้อมูลโปรไฟล์ การศึกษา และเกียรติบัตร
│   ├── layouts/
│   │   └── BaseLayout.astro # Layout หลัก (Header, Nav, Footer, Safe Area)
│   ├── pages/
│   │   ├── index.astro      # หน้าแรกของเว็บไซต์
│   │   └── projects/[id].astro  # หน้า case study ของผลงานเด่น
│   ├── scripts/             # ลูกเล่นของชื่อและภาพตัวอย่างผลงาน
│   ├── styles/
│   │   └── global.css       # ชุดสีตัวแปร และเลย์เอาต์ Responsive ทั้งหมด
│   └── utils/
│       └── github.ts        # ดึงสถิติ GitHub API ตอนบิลด์
├── tests/                   # ตรวจว่าเนื้อหา ภาพ และ sitemap ตรงกัน
├── DESIGN.md                # ระบบดีไซน์
├── PRODUCT.md               # กลุ่มเป้าหมายและข้อจำกัด
├── package.json
└── astro.config.mjs
```

---

## คำสั่งเริ่มต้นใช้งาน (Getting Started)

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. รันโหมด Development
```bash
npm run dev
```
เปิดเบราว์เซอร์ที่ `http://localhost:4321`

### 3. บิลด์สำหรับ Production
```bash
npm run build
```
ไฟล์พร้อมใช้งานจะอยู่ในโฟลเดอร์ `dist/`

### 4. ทดสอบพรีวิวผลลัพธ์บิลด์
```bash
npm run preview
```
