"use client";

import Image from "next/image";
import { useState } from "react";
import DjayBotLink from "./DjayBotLink";
import styles from "./DjayBotDemo.module.css";

const copy = {
  en: {
    headline: "Your shop is closed.",
    highlight: "A customer wants to book.",
    summary: "DJay Bot is an AI chatbot for your website. It uses your price list to answer questions and takes booking requests for your team to confirm.",
    trial: "Try website chat free",
    examples: "See more examples",
    terms: "7 days · 260 credits · Card verification required",
    details: "Trial details",
    shop: "Studio S · Hair salon",
    sample: "Website chat · Fictional example",
    choose: "Choose a customer question",
    customer: "Customer",
    assistant: "DJay Bot · AI assistant",
    notice: "Sample replies only. No message or booking is sent.",
    scenarios: [
      {
        label: "Booking",
        question: "Can I book a haircut tomorrow?",
        answer: "I can take your request. Morning or afternoon? The salon will confirm your time.",
        response: "Afternoon, please.",
        result: "Your team confirms the appointment."
      },
      {
        label: "Price",
        question: "How much is a haircut?",
        answer: "A haircut is ฿350, including a wash. Would you like to request a time?",
        response: "Tomorrow morning, please.",
        result: "The price comes from the sample salon’s price list."
      },
      {
        label: "Talk to staff",
        question: "Can the stylist match a photo?",
        answer: "The stylist can check that for you. Would you like me to pass your question along?",
        response: "Yes, please.",
        result: "A person handles the custom request."
      }
    ]
  },
  th: {
    headline: "ร้านปิดแล้ว",
    highlight: "ลูกค้าทักมาจองคิว",
    summary: "DJay Bot คือแชตบอต AI บนเว็บไซต์ของคุณ ตอบราคาจากข้อมูลของร้าน ถามเวลาที่ลูกค้าสะดวก แล้วส่งคำขอจองให้ทีมยืนยัน",
    trial: "ลองแชตบนเว็บฟรี",
    examples: "ดูตัวอย่างธุรกิจอื่น",
    terms: "7 วัน · 260 เครดิต · ต้องยืนยันบัตร",
    details: "ดูเงื่อนไข",
    shop: "Studio S · ร้านทำผม",
    sample: "แชตบนเว็บไซต์ · ตัวอย่างสมมติ",
    choose: "เลือกคำถามของลูกค้า",
    customer: "ลูกค้า",
    assistant: "DJay Bot · ผู้ช่วย AI",
    notice: "แสดงตัวอย่างเท่านั้น ไม่มีการส่งข้อความหรือจองจริง",
    scenarios: [
      {
        label: "จองคิว",
        question: "พรุ่งนี้จองคิวตัดผมได้ไหมคะ",
        answer: "รับคำขอจองให้ได้ค่ะ สะดวกช่วงเช้าหรือบ่ายคะ ทางร้านจะยืนยันเวลาอีกครั้งค่ะ",
        response: "ช่วงบ่ายค่ะ",
        result: "ทีมร้านเป็นผู้ยืนยันเวลานัด"
      },
      {
        label: "ถามราคา",
        question: "ตัดผมราคาเท่าไหร่คะ",
        answer: "ตัดผมพร้อมสระ 350 บาทค่ะ ต้องการจองช่วงเวลาไหนคะ",
        response: "พรุ่งนี้เช้าค่ะ",
        result: "ตอบจากรายการราคาของร้านตัวอย่าง"
      },
      {
        label: "คุยกับพนักงาน",
        question: "อยากทำผมตามรูป ช่างทำได้ไหมคะ",
        answer: "ขอให้ช่างช่วยดูให้นะคะ ให้ส่งคำถามนี้ต่อให้ช่างไหมคะ",
        response: "ได้เลยค่ะ",
        result: "ส่งต่อให้คนตอบคำถามเฉพาะทาง"
      }
    ]
  }
};

export default function DjayBotDemo({ page }) {
  const [selected, setSelected] = useState(0);
  const text = copy[page.locale];

  return (
    <section className={styles.demo} aria-labelledby="djay-bot-title">
      <div className={styles.pitch}>
        <Image src="/djay-bot-wordmark.webp" width={165} height={27} alt="DJay Bot" />
        <h2 id="djay-bot-title">{text.headline} <strong>{text.highlight}</strong></h2>
        <p>{text.summary}</p>
        <div className={styles.actions}>
          <DjayBotLink page={page} to="trial" className={styles.trial}>
            {text.trial} <span aria-hidden="true">↗</span>
          </DjayBotLink>
          <DjayBotLink page={page} to="examples">{text.examples}</DjayBotLink>
        </div>
        <small>{text.terms} <DjayBotLink page={page} to="pricing">{text.details}</DjayBotLink></small>
      </div>

      <div className={styles.chat}>
        <div className={styles.shop}>
          <span aria-hidden="true">S</span>
          <div><strong>{text.shop}</strong><small>{text.sample}</small></div>
          <time dateTime="22:40">22:40</time>
        </div>
        <div className={styles.messages} aria-live="polite" aria-atomic="true">
          {text.scenarios.map((item, index) => (
            <div key={item.label} aria-hidden={selected !== index}>
              <p className={styles.customer}><span className="sr-only">{text.customer} </span>{item.question}</p>
              <small>{text.assistant}</small>
              <p className={styles.answer}>{item.answer}</p>
              <p className={styles.customer}><span className="sr-only">{text.customer} </span>{item.response}</p>
              <p className={styles.outcome}><span aria-hidden="true">✓</span> {item.result}</p>
            </div>
          ))}
        </div>
        <fieldset className={styles.options}>
          <legend>{text.choose}</legend>
          {text.scenarios.map((item, index) => (
            <button type="button" key={item.label} aria-pressed={selected === index}
              onClick={() => setSelected(index)}>
              {item.label}
            </button>
          ))}
        </fieldset>
        <small className={styles.notice}>{text.notice}</small>
      </div>
    </section>
  );
}
