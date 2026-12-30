import { profile } from "./profile";
import type { Content } from "./types";

export const vi: Content = {
  meta: {
    title: `${profile.name} · Fullstack Developer`,
    description: "Portfolio của một fullstack developer: web, mobile và những gì đằng sau.",
  },
  nav: { about: "Giới thiệu", skills: "Kỹ năng", projects: "Dự án", build: "Cách xây" },
  hero: {
    greeting: `Xin chào, mình là ${profile.name}`,
    headline: "Fullstack Developer",
    intro: "Mình xây sản phẩm từ giao diện đến server, và đang đưa chúng lên cả mobile.",
    cta: "Xem dự án",
  },
  about: {
    title: "Giới thiệu",
    paragraphs: [
      "Mình thích làm trọn một tính năng: thiết kế dữ liệu, viết API, dựng giao diện rồi đưa lên chạy thật.",
      "Trang này cũng là một dự án nhỏ để cho thấy cách mình chọn công nghệ và tổ chức code.",
    ],
  },
  skills: {
    title: "Kỹ năng",
    groups: [
      { name: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { name: "Backend", items: ["Java"] },
      { name: "Mobile", items: ["Kotlin Multiplatform", "Compose Multiplatform", "Flutter"] },
      { name: "Công cụ", items: ["Git", "GitHub Actions", "pnpm"] },
    ],
  },
  projects: {
    title: "Dự án",
    soon: "Sắp ra mắt",
    view: "Xem mã nguồn",
    items: [
      {
        id: "portfolio",
        title: "Portfolio này",
        description: "Web tĩnh song ngữ, có dark mode, test tự động trước khi publish.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
        status: "live",
        href: profile.repo,
      },
      {
        id: "mobile-app",
        title: "Ứng dụng mobile",
        description: "Sẽ xuất hiện ở đây khi có mặt trên store.",
        tags: ["Mobile"],
        status: "soon",
      },
    ],
  },
  build: {
    title: "Trang này được xây thế nào",
    points: [
      { name: "Render tĩnh", detail: "Next.js xuất sẵn HTML lúc build, không cần server." },
      { name: "An toàn kiểu", detail: "Nội dung hai ngôn ngữ dùng chung một kiểu TypeScript, thiếu trường nào là build lỗi." },
      { name: "Kiểm thử", detail: "Vitest cho nội dung, Playwright cho trang đã build." },
      { name: "Phát hành", detail: "Một script chạy lint, kiểm tra kiểu và test, đạt hết mới publish." },
    ],
  },
  footer: { contact: "Liên hệ" },
  ui: { toggleTheme: "Đổi giao diện sáng/tối", otherLanguage: "English" },
  notFound: { title: "Không tìm thấy trang", back: "Về trang chủ" },
};
