import type { QrMode } from './qr-tool-data';

const instructions = {
 en: {
  url: ['Paste your link', 'Add the complete website, menu, profile or form URL. Check that the destination opens before printing.'],
  logo: ['Add a link and logo', 'Enter your destination URL and choose your logo. Keep a clear border and scan-test the final design.'],
  wifi: ['Enter your Wi-Fi details', 'Enter the network name (SSID), select its security type and enter the password when required. Match the router settings exactly.'],
  vcard: ['Enter contact details', 'Add the name, phone number, email and other contact fields you want the recipient to save.'],
  text: ['Enter your text', 'Type the message or reference text that should appear when someone scans the code.'],
  email: ['Prepare the email', 'Enter the recipient email address, subject and optional message. Scanning opens an email draft; it does not send it.'],
  whatsapp: ['Prepare the chat link', 'Enter the full phone number with country code and an optional starting message. Scanning opens WhatsApp; it does not send a message.']
 },
 th: {
  url: ['วางลิงก์', 'ใส่ URL เว็บไซต์ เมนู โปรไฟล์ หรือฟอร์มให้ครบ และตรวจสอบปลายทางก่อนพิมพ์'],
  logo: ['ใส่ลิงก์และโลโก้', 'กรอก URL ปลายทางและเลือกโลโก้ เว้นขอบให้ชัดและทดลองสแกนแบบสุดท้ายก่อนใช้'],
  wifi: ['กรอกข้อมูล Wi-Fi', 'กรอกชื่อเครือข่าย (SSID) เลือกประเภทความปลอดภัย และใส่รหัสผ่านเมื่อจำเป็นให้ตรงกับเราเตอร์'],
  vcard: ['กรอกข้อมูลผู้ติดต่อ', 'ใส่ชื่อ เบอร์โทร อีเมล และข้อมูลผู้ติดต่อที่ต้องการให้ผู้สแกนบันทึก'],
  text: ['กรอกข้อความ', 'พิมพ์ข้อความหรือข้อมูลอ้างอิงที่ต้องการให้แสดงเมื่อสแกน QR'],
  email: ['เตรียมอีเมล', 'ใส่อีเมลผู้รับ หัวข้อ และข้อความตามต้องการ การสแกนเปิดอีเมลฉบับร่าง ไม่ได้ส่งให้อัตโนมัติ'],
  whatsapp: ['เตรียมลิงก์แชต', 'ใส่เบอร์โทรพร้อมรหัสประเทศและข้อความเริ่มต้นตามต้องการ การสแกนเปิด WhatsApp แต่ไม่ได้ส่งข้อความ']
 },
 vi: {
  url: ['Nhập liên kết', 'Thêm URL đầy đủ của website, menu, hồ sơ hoặc biểu mẫu. Kiểm tra đích đến trước khi in.'],
  logo: ['Thêm liên kết và logo', 'Nhập URL đích và chọn logo. Giữ viền rõ ràng và quét thử thiết kế cuối cùng.'],
  wifi: ['Nhập thông tin Wi-Fi', 'Nhập tên mạng (SSID), chọn loại bảo mật và mật khẩu khi cần, đúng với cài đặt bộ định tuyến.'],
  vcard: ['Nhập thông tin liên hệ', 'Thêm tên, số điện thoại, email và các thông tin mà người quét có thể lưu.'],
  text: ['Nhập văn bản', 'Nhập thông điệp hoặc mã tham chiếu cần hiển thị khi quét QR.'],
  email: ['Chuẩn bị email', 'Nhập email người nhận, chủ đề và nội dung tùy chọn. Quét mã mở bản nháp, không tự gửi email.'],
  whatsapp: ['Chuẩn bị liên kết trò chuyện', 'Nhập số điện thoại kèm mã quốc gia và tin nhắn mở đầu tùy chọn. Quét mã mở WhatsApp, không tự gửi tin nhắn.']
 }
} as const;

export function qrInputInstruction(mode: QrMode = 'url', locale: keyof typeof instructions = 'en') {
 const [title, text] = instructions[locale][mode];
 return {title,text};
}
