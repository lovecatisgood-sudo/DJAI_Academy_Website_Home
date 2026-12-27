import Image from "next/image";
import DjayBotLink from "./DjayBotLink";
import styles from "./DjayBotRecommendations.module.css";

export function DjayBotService({ page }) {
  const th = page.locale === "th";
  return (
    <aside className={styles.service}>
      <strong>{th ? "ลูกค้าถามเรื่องเดิมทุกวันไหม" : "Answering the same questions every day?"}</strong>
      <p>{th
        ? "ให้ DJay Bot ตอบเรื่องเวลาเปิดร้าน ราคา และบริการ พร้อมรับคำขอจองให้ทีม"
        : "DJay Bot uses your hours, prices and services to answer questions and take booking requests."}</p>
      <DjayBotLink page={page} to="examples" className={styles.link}>
        {th ? "ดูตัวอย่าง DJay Bot" : "See DJay Bot examples"} ↗
      </DjayBotLink>
    </aside>
  );
}

export function DjayBotInstallation({ page }) {
  return (
    <DjayBotLink page={page} to="website" className={styles.link}>
      {page.locale === "th"
        ? "ดูวิธีติดตั้ง DJay Bot บนเว็บไซต์ที่มีอยู่"
        : "See how to add DJay Bot to your existing website"} ↗
    </DjayBotLink>
  );
}

export function DjayBotPortfolio({ page }) {
  const th = page.locale === "th";
  return (
    <section className={styles.product} aria-labelledby="djay-product">
      <Image src="/djay-bot-wordmark.webp" width={158} height={26} alt="DJay Bot" />
      <div>
        <small>{th ? "ผลิตภัณฑ์ของ DJAI" : "Built by DJAI"}</small>
        <h2 id="djay-product">{th ? "จากแชตสู่คำขอจอง" : "From a chat to a booking request"}</h2>
        <p>{th
          ? "ลูกค้าถามว่า “พรุ่งนี้มีคิวว่างไหม” DJay Bot ถามบริการและเวลาที่ต้องการ แล้วให้ทีมยืนยันนัด"
          : "A customer asks, “Can I book tomorrow?” DJay Bot collects the service and preferred time for your staff to confirm."}</p>
      </div>
      <DjayBotLink page={page} to="examples" className={styles.button}>
        {th ? "ดูตัวอย่างการรับจอง" : "See booking examples"} ↗
      </DjayBotLink>
    </section>
  );
}

export function DjayBotSkillExample({ page }) {
  const th = page.locale === "th";
  return (
    <aside className={styles.lesson} aria-labelledby="djay-example">
      <small>{th ? "ตัวอย่างการใช้ Skill กับ DJay Bot" : "An example with DJay Bot"}</small>
      <h2 id="djay-example">{th ? "“มีลูกค้ากี่คนที่ยังรอคำตอบอยู่”" : "“How many customers are waiting for a reply?”"}</h2>
      <p>{th
        ? "ลองตั้งกติกาให้ผู้ช่วย AI นับแชตที่รอตอบโดยไม่ส่งข้อความ ถ้ามีสิทธิ์ใช้ DJ Assistant ให้เชื่อมร้านเดียวผ่าน DJay Bot MCP เลือก “อ่านและร่างเท่านั้น” แล้วลองถามคำถามนี้"
        : "Give your AI assistant a rule to count unanswered chats without sending anything. With DJ Assistant access, connect one shop through DJay Bot MCP, choose “Read and draft only” and ask the question."}</p>
      <DjayBotLink page={page} to="mcp" className={styles.link}>
        {th ? "ดูวิธีเชื่อมต่อ DJay Bot ผ่าน MCP" : "Open the DJay Bot MCP guide"} ↗
      </DjayBotLink>
    </aside>
  );
}
