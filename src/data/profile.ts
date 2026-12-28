export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  description: string;
  category: 'education' | 'experience';
  /** ระดับการศึกษา เช่น ปวส. ใช้กับ education เท่านั้น */
  degree?: string;
  gpax?: string;
  link?: string;
}

export interface ContactItem {
  label: string;
  value: string;
  href: string;
}

export interface CertificateItem {
  id: number;
  title: string;
  issuer: string;
  date: string;
  description: string;
  /** File name in src/assets/certificates */
  image: string;
  category?: 'award' | 'training';
  /** ทักษะที่แข่ง ใช้กับ award เท่านั้น */
  skill?: string;
}

export const profileData = {
  name: 'นัฐพงษ์ นาคอ่วม (Nattapong Nakaom)',
  handle: '@equalignorecase',
  role: 'Web Developer / Full-Stack Developer',
  location: 'Nakhon Pathom, Thailand',
  availability: 'พร้อมร่วมงาน',
  // Add '/resume.pdf' after placing the real PDF in public/, or use its hosted URL.
  resumeUrl: '',
  bio: 'มุ่งมั่นพัฒนาเว็บแอปพลิเคชันและ API ประสิทธิภาพสูงด้วย Next.js, React, TypeScript และ Python พร้อมทักษะด้านระบบเครือข่ายและ IoT',
  highlights: [
    'รางวัลรองชนะเลิศอันดับ 3 การแข่งขันทักษะเทคโนโลยีเครือข่ายระดับชาติ (มาตรฐานเหรียญทอง) ประจำปี 2567',
    'รางวัลรองชนะเลิศอันดับ 1 ทักษะเทคโนโลยีเครือข่ายระดับภาคกลาง (มาตรฐานเหรียญทอง) ประจำปี 2567',
    'ผลการเรียนยอดเยี่ยม GPAX 3.86 (ปวส.) และ 3.81 (ปวช.) สาขาวิชาเทคโนโลยีสารสนเทศ',
    'มีประสบการณ์จริงด้าน Web Developer & IT Technical ในองค์กร (Masaru Marketing)',
  ],
  // แสดงเป็นโลโก้บนหน้าแรก ตัวที่ใช้ในผลงานอยู่หน้าสุดของแต่ละกลุ่ม
  // จำนวนต่อกลุ่มหารสี่ลงตัว เพื่อให้เต็มแถวทั้งจอกว้าง 4 คอลัมน์และจอแคบ 2 คอลัมน์
  skills: [
    {
      category: 'Languages',
      items: ['TypeScript', 'Python', 'JavaScript', 'HTML5', 'CSS3', 'PHP', 'Java', 'C++'],
    },
    {
      category: 'Frameworks & Libraries',
      items: [
        'Next.js', 'React', 'Tailwind CSS', 'Astro',
        'FastAPI', 'Drizzle ORM', 'Zod', 'Vue.js',
        'Three.js', 'Express.js', 'Flask', 'Prisma',
      ],
    },
    {
      category: 'Databases & Cloud',
      items: ['PostgreSQL', 'Supabase', 'Firebase', 'SQLite', 'MySQL', 'MongoDB', 'AWS', 'Google Cloud'],
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'GitHub Actions', 'Vercel', 'Vitest', 'Gemini', 'Docker', 'Figma'],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      period: '2567 — 2568',
      title: 'สาขาวิชาเทคโนโลยีสารสนเทศ',
      degree: 'ปวส.',
      gpax: '3.86',
      institution: 'วิทยาลัยอาชีวศึกษานครปฐม',
      description: 'ศึกษาการพัฒนาเว็บแอปพลิเคชันขั้นสูง สถาปัตยกรรมระบบเครือข่าย และการจัดการฐานข้อมูล',
      category: 'education',
    },
    {
      period: '2564 — 2566',
      title: 'สาขาวิชาเทคโนโลยีสารสนเทศ',
      degree: 'ปวช.',
      gpax: '3.81',
      institution: 'วิทยาลัยอาชีวศึกษานครปฐม',
      description: 'ศึกษาพื้นฐานการเขียนโปรแกรมคอมพิวเตอร์ การจัดการฐานข้อมูล และระบบเครือข่ายเบื้องต้น',
      category: 'education',
    },
    {
      period: '2567',
      title: 'Web Developer & IT Support',
      institution: 'Masaru Marketing',
      description: 'ดูแลและพัฒนาเว็บไซต์ รวมถึงงานด้านเทคนิคและการจัดการโครงสร้างพื้นฐานระบบไอทีในองค์กร',
      category: 'experience',
    },
  ] as EducationItem[],
  certificates: [
    {
      id: 1,
      title: 'รองชนะเลิศอันดับ 3 (ระดับชาติ)',
      issuer: 'มาตรฐานเหรียญทอง',
      date: '2567',
      description: 'การแข่งขันทักษะวิชาชีพ ทักษะเทคโนโลยีเครือข่าย ประจำปีการศึกษา 2567 ณ วิทยาลัยเทคนิคตรัง',
      image: '1.png',
      category: 'award',
      skill: 'ทักษะเทคโนโลยีเครือข่าย',
    },
    {
      id: 5,
      title: 'รองชนะเลิศอันดับ 1 (ระดับภาคกลาง)',
      issuer: 'มาตรฐานเหรียญทอง',
      date: '2567',
      description: 'การแข่งขันทักษะวิชาชีพ ทักษะเทคโนโลยีเครือข่าย ประจำปีการศึกษา 2567 ณ วิทยาลัยเทคนิคพระนครศรีอยุธยา',
      image: '5.jpg',
      category: 'award',
      skill: 'ทักษะเทคโนโลยีเครือข่าย',
    },
    {
      id: 3,
      title: 'รองชนะเลิศอันดับ 2 (ระดับภาคกลาง)',
      issuer: 'มาตรฐานเหรียญเงิน',
      date: '2567',
      description: 'รางวัลรองชนะเลิศอันดับ 2 การแข่งขันทักษะวิชาชีพ ทักษะเทคโนโลยีเครือข่าย ประจำปีการศึกษา 2567 ณ วิทยาลัยเทคนิคสุพรรณบุรี',
      image: '3.jpg',
      category: 'award',
      skill: 'ทักษะเทคโนโลยีเครือข่าย',
    },
    {
      id: 2,
      title: 'รองชนะเลิศอันดับ 3 (ระดับภาคกลาง)',
      issuer: 'มาตรฐานเหรียญทอง',
      date: '2566',
      description: 'การแข่งขันทักษะวิชาชีพ ทักษะการเขียนโปรแกรมคอมพิวเตอร์ ประจำปีการศึกษา 2566',
      image: '2.jpg',
      category: 'award',
      skill: 'ทักษะการเขียนโปรแกรมคอมพิวเตอร์',
    },
    {
      id: 4,
      title: 'รองชนะเลิศอันดับ 3 (ระดับภาคกลาง)',
      issuer: 'มาตรฐานเหรียญเงิน',
      date: '2565',
      description: 'การแข่งขันทักษะวิชาชีพ ทักษะการเขียนโปรแกรมคอมพิวเตอร์ ประจำปีการศึกษา 2565',
      image: '4.jpg',
      category: 'award',
      skill: 'ทักษะการเขียนโปรแกรมคอมพิวเตอร์',
    },
    {
      id: 6,
      title: 'อบรมโครงการพัฒนาทักษะวิชาชีพขั้นสูง',
      issuer: 'การพัฒนาระบบสมองกลฝังตัว',
      date: '2567',
      description: 'อบรมโครงการพัฒนาทักษะวิชาชีพขั้นสูงพร้อมสร้างนวัตกรรมด้านอิเล็กทรอนิกส์ปัญญาประดิษฐ์และข้อมูล หัวข้อ การพัฒนาระบบสมองกลฝังตัว',
      image: '6.jpg',
      category: 'training',
    },
    {
      id: 7,
      title: 'อบรมโครงการพัฒนาทักษะวิชาชีพขั้นสูง',
      issuer: 'การพัฒนาระบบอินเทอร์เน็ตในทุกสิ่ง (IoT)',
      date: '2567',
      description: 'อบรมโครงการพัฒนาทักษะวิชาชีพขั้นสูงพร้อมสร้างนวัตกรรมด้านอิเล็กทรอนิกส์ปัญญาประดิษฐ์และข้อมูล หัวข้อ การพัฒนาระบบอินเทอร์เน็ตในทุกสิ่ง',
      image: '7.jpg',
      category: 'training',
    },
    {
      id: 8,
      title: 'อบรมเกี่ยวกับระบบเครือข่าย',
      issuer: 'Cisco Networking Academy',
      date: '2568',
      description: 'อบรมเกี่ยวกับระบบเครือข่าย Cisco Networking Academy',
      image: '8.jpg',
      category: 'training',
    },
  ] as CertificateItem[],
  contacts: [
    {
      label: 'Email',
      value: 'azzzx30089@gmail.com',
      href: 'mailto:azzzx30089@gmail.com',
    },
    {
      label: 'GitHub',
      value: 'github.com/equalignorecase',
      href: 'https://github.com/equalignorecase',
    },
  ] satisfies ContactItem[],
};

