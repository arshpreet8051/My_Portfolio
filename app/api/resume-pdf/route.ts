import { NextResponse } from "next/server";
import {
  personalInfo,
  experience,
  projects,
  skills,
  education,
  achievements
} from "@/lib/data";

export async function GET() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${personalInfo.name} — Resume</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.5;
      color: #111827;
      background: #ffffff;
      padding: 32px 40px;
      max-width: 820px;
      margin: 0 auto;
    }
    @media print {
      body { padding: 0; max-width: 100%; }
      @page { margin: 15mm 15mm 15mm 15mm; size: A4; }
      .no-print { display: none !important; }
    }
    header {
      border-bottom: 2px solid #111827;
      padding-bottom: 14px;
      margin-bottom: 20px;
    }
    h1 { font-size: 26px; font-weight: 800; letter-spacing: -0.5px; color: #111827; }
    .subtitle { font-size: 14px; font-weight: 600; color: #4b5563; margin-top: 2px; }
    .contact-links {
      margin-top: 8px;
      font-size: 12px;
      color: #4b5563;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .contact-links a { color: #1f2937; text-decoration: none; font-weight: 500; }
    .section-title {
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #111827;
      border-bottom: 1px solid #e5e7eb;
      padding-bottom: 4px;
      margin: 18px 0 10px 0;
    }
    .exp-item { margin-bottom: 14px; }
    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-size: 13px;
    }
    .exp-role { font-weight: 700; color: #111827; }
    .exp-company { font-weight: 600; color: #374151; }
    .exp-time { font-size: 11px; color: #6b7280; font-family: monospace; }
    ul { list-style-type: square; margin-left: 18px; margin-top: 5px; }
    li { font-size: 12px; color: #374151; margin-bottom: 3px; line-height: 1.45; }
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px 16px;
      font-size: 12px;
    }
    .skill-cat { font-weight: 700; color: #111827; }
    .skill-list { color: #4b5563; }
    .btn-bar {
      margin-bottom: 24px;
      display: flex;
      gap: 12px;
    }
    .btn {
      background: #111827;
      color: #ffffff;
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 600;
      border-radius: 6px;
      text-decoration: none;
      cursor: pointer;
      border: none;
    }
  </style>
</head>
<body>
  <div class="btn-bar no-print">
    <button class="btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
    <a class="btn" style="background:#4b5563" href="/">← Back to Portfolio</a>
  </div>

  <header>
    <h1>${personalInfo.name}</h1>
    <div class="subtitle">${personalInfo.title} · ${personalInfo.company}</div>
    <div class="contact-links">
      <span>📍 ${personalInfo.location}</span>
      <span>✉️ <a href="mailto:${personalInfo.email}">${personalInfo.email}</a></span>
      <span>📞 ${personalInfo.phone}</span>
      <span>🔗 <a href="${personalInfo.linkedin}">LinkedIn</a></span>
      <span>💻 <a href="${personalInfo.github}">GitHub</a></span>
    </div>
  </header>

  <section>
    <div class="section-title">Professional Summary</div>
    <p style="font-size:12px; color:#374151; line-height:1.5;">${personalInfo.heroSubtitle}</p>
  </section>

  <section>
    <div class="section-title">Work Experience</div>
    ${experience
      .map(
        (e) => `
      <div class="exp-item">
        <div class="exp-header">
          <div><span class="exp-role">${e.role}</span> — <span class="exp-company">${e.org}</span></div>
          <span class="exp-time">${e.time}</span>
        </div>
        <ul>
          ${e.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>
    `
      )
      .join("")}
  </section>

  <section>
    <div class="section-title">Selected Engineering Projects</div>
    ${projects
      .slice(0, 4)
      .map(
        (p) => `
      <div class="exp-item">
        <div class="exp-header">
          <div><span class="exp-role">${p.title}</span> <span style="font-size:11px; color:#4b5563;">(${p.tags.join(", ")})</span></div>
          <span class="exp-time">${p.metric}</span>
        </div>
        <p style="font-size:12px; color:#374151; margin-top:2px;">${p.description}</p>
      </div>
    `
      )
      .join("")}
  </section>

  <section>
    <div class="section-title">Technical Skills</div>
    <div class="skills-grid">
      ${Object.entries(skills)
        .map(
          ([k, v]) => `
        <div><span class="skill-cat">${k}:</span> <span class="skill-list">${v.join(", ")}</span></div>
      `
        )
        .join("")}
    </div>
  </section>

  <section>
    <div class="section-title">Education & Honors</div>
    ${education
      .map(
        (ed) => `
      <div class="exp-item">
        <div class="exp-header">
          <span class="exp-role">${ed.school}</span>
          <span class="exp-time">${ed.meta}</span>
        </div>
        <p style="font-size:12px; color:#4b5563; font-weight:600;">${ed.detail}</p>
      </div>
    `
      )
      .join("")}
  </section>

  <section>
    <div class="section-title">Key Achievements</div>
    <ul>
      ${achievements.map((a) => `<li>${a}</li>`).join("")}
    </ul>
  </section>
</body>
</html>`;

  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
