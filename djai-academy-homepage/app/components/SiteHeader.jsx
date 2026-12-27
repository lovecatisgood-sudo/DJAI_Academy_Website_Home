"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import DjayBotLink from "./DjayBotLink";
import { schoolUrlFor, urlFor } from "../lib/i18n";
import { headerStateFor } from "../lib/header-navigation";

const navCopy = {
  en: {
    build: "Development",
    mainNavigation: "Main navigation",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    services: "Services",
    promo: "Web Development Promo",
    portfolio: "Portfolio",
    tools: "Free Tools",
    resources: "Resources",
    camPdf: "Cam PDF",
    school: "DJAI School",
    discussProject: "Discuss a project",
    switchLabel: "Select language",
    brandLabel: "DJAI Academy"
  },
  th: {
    build: "พัฒนากับ DJAI",
    mainNavigation: "เมนูหลัก",
    openMenu: "เปิดเมนู",
    closeMenu: "ปิดเมนู",
    services: "บริการ",
    promo: "โปรโมชันพัฒนาเว็บไซต์",
    portfolio: "ผลงาน",
    tools: "เครื่องมือฟรี",
    resources: "บทความและคู่มือ",
    camPdf: "Cam PDF",
    school: "เรียนกับ DJAI School",
    discussProject: "คุยเรื่องโปรเจกต์",
    switchLabel: "เลือกภาษา",
    brandLabel: "DJAI Academy"
  },
  vi: {
    build: "Xây dựng cùng DJAI",
    mainNavigation: "Điều hướng chính",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    services: "Dịch vụ",
    promo: "Ưu đãi làm website",
    portfolio: "Dự án",
    tools: "Công cụ miễn phí",
    resources: "Tài nguyên",
    camPdf: "Cam PDF",
    school: "Học tại DJAI School",
    discussProject: "Trao đổi dự án",
    switchLabel: "Chọn ngôn ngữ",
    brandLabel: "DJAI Academy"
  },
  "zh-CN": {
    build: "与 DJAI 一起开发",
    mainNavigation: "主导航",
    openMenu: "打开导航",
    closeMenu: "关闭导航",
    services: "开发服务",
    promo: "网站开发优惠",
    portfolio: "项目案例",
    tools: "免费工具",
    resources: "资源",
    camPdf: "Cam PDF",
    school: "在 DJAI School 学习",
    discussProject: "洽谈项目",
    switchLabel: "选择语言",
    brandLabel: "DJAI Academy"
  },
  "zh-TW": {
    build: "與 DJAI 一起開發",
    mainNavigation: "主選單",
    openMenu: "開啟導覽",
    closeMenu: "關閉導覽",
    services: "開發服務",
    promo: "網站開發優惠",
    portfolio: "專案案例",
    tools: "免費工具",
    resources: "資源",
    camPdf: "Cam PDF",
    school: "在 DJAI School 學習",
    discussProject: "洽談專案",
    switchLabel: "選擇語言",
    brandLabel: "DJAI Academy"
  }
};

function DevelopmentDropdown({ active, copy, locale }) {
  const developmentLinks = [
    [copy.services, urlFor("service", locale)],
    [copy.promo, urlFor("promo", locale)],
    [copy.portfolio, urlFor("portfolio", locale)]
  ];

  return (
    <div className="nav-dropdown">
      <a
        className="nav-dropdown-trigger"
        href={urlFor("development", locale)}
        aria-current={active ? "page" : undefined}
      >
        {copy.build}
      </a>
      <div className="dropdown-panel" aria-label={copy.build}>
        {developmentLinks.map(([label, href]) => (
          <a href={href} key={label}>
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function SiteHeader({ locale = "en", currentRoute = "home", languageHref, languageHrefs, djayBot }) {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const languages = useRef(null);
  const copy = navCopy[locale] || navCopy.en;
  const { activeItem, currentLanguage, languageOptions } = headerStateFor({
    locale,
    currentRoute,
    languageHref,
    languageHrefs
  });

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 1120px)");
    const root = header.current;
    const options = languages.current;
    function dismiss(event) {
      if (!options.contains(event.target)) options.open = false;
      if (!root.contains(event.target)) setOpen(false);
    }
    function reset() {
      options.open = false;
      setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    mobile.addEventListener("change", reset);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      mobile.removeEventListener("change", reset);
    };
  }, []);

  function handleKeyDown(event) {
    if (event.key !== "Escape") return;
    if (languages.current.open) {
      languages.current.open = false;
      languages.current.querySelector("summary").focus();
    } else if (open) {
      setOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="site-header" ref={header} onKeyDown={handleKeyDown}>
      <a className="brand" href={urlFor("home", locale)} aria-label={copy.brandLabel}>
        <Image src="/djai-logo-small.webp" alt={copy.brandLabel} width={180} height={97} loading="eager" />
      </a>

      {djayBot && (
        <DjayBotLink page={djayBot} to="overview" className="djay-mobile">
          DJay Bot <span aria-hidden="true">↗</span>
        </DjayBotLink>
      )}

      <button
        className="menu-button"
        ref={menuButton}
        type="button"
        aria-expanded={open}
        aria-controls="site-navigation"
        aria-label={open ? copy.closeMenu : copy.openMenu}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="site-navigation" className={open ? "nav is-open" : "nav"} aria-label={copy.mainNavigation}>
        <DevelopmentDropdown active={activeItem === "build"} copy={copy} locale={locale} />
        <a href={urlFor("tools", locale)} aria-current={activeItem === "tools" ? "page" : undefined}>
          {copy.tools}
        </a>
        {djayBot && (
          <DjayBotLink page={djayBot} to="overview" className="djay-desktop">
            DJay Bot <span aria-hidden="true">↗</span>
          </DjayBotLink>
        )}
        <a href="/Cam_PDF_Scan_Signer_QR-Gen/" aria-current={activeItem === "camPdf" ? "page" : undefined}>
          {copy.camPdf}
        </a>
        <a href={schoolUrlFor(locale)}>{copy.school}</a>
        <a href={urlFor("blog", locale)} aria-current={activeItem === "resources" ? "page" : undefined}>
          {copy.resources}
        </a>
        <details className="language-options" ref={languages}>
          <summary className="language-switch" aria-label={`${copy.switchLabel}: ${currentLanguage.label}`}>
            <span>{currentLanguage.code}</span>
            <span className="language-chevron" aria-hidden="true">⌄</span>
          </summary>
          <div className="header-language-panel">
            {languageOptions.map((item) => (
              <a className="language-choice" href={item.href} hrefLang={item.locale} key={item.locale}>
                <span className="language-code" aria-hidden="true">{item.code}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </details>
        <a className="nav-subscribe" href="mailto:contact@djai.academy">
          {copy.discussProject}
        </a>
      </nav>
    </header>
  );
}
