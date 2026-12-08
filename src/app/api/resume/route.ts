import { NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, "-")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = (current + " " + word).trim();
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildResumePdf(): Buffer {
  const { profile, about, projects, experience, education, skillCategories } =
    portfolioData;

  const entries: { text: string; size: number; y: number; bold?: boolean }[] = [];
  let y = 752;

  const pushLine = (text: string, size: number, step: number, bold = false) => {
    entries.push({ text, size, y, bold });
    y -= step;
  };

  pushLine(profile.name.toUpperCase(), 18, 18, true);
  pushLine(`${profile.email}  |  ${profile.phone}`, 9.5, 14);
  pushLine(`${profile.linkedinUrl}  |  ${profile.githubUrl}`, 8.5, 20);

  pushLine("SUMMARY", 11, 14, true);
  for (const line of wrapText(about.summary, 94)) {
    pushLine(line, 9, 12);
  }
  y -= 6;

  pushLine("PROJECTS", 11, 14, true);
  for (const project of projects) {
    pushLine(`${project.title} - ${project.subtitle}`, 9.5, 12, true);
    for (const bullet of project.highlights) {
      for (const wrapped of wrapText(`- ${bullet}`, 94)) {
        pushLine(wrapped, 8.5, 11);
      }
    }
    y -= 4;
  }

  pushLine("WORK EXPERIENCE", 11, 14, true);
  for (const exp of experience) {
    pushLine(`${exp.company} (${exp.role})  |  ${exp.period}`, 9.5, 12, true);
    for (const bullet of exp.bullets) {
      for (const wrapped of wrapText(`- ${bullet}`, 94)) {
        pushLine(wrapped, 8.5, 11);
      }
    }
    y -= 4;
  }

  pushLine("EDUCATION", 11, 14, true);
  for (const edu of education) {
    pushLine(`${edu.degree} - ${edu.institution} (${edu.period})`, 9, 12);
  }
  y -= 6;

  pushLine("ACHIEVEMENTS", 11, 14, true);
  pushLine("- Ranked #1 in operational efficiency out of a 70-member team.", 8.5, 11);
  pushLine("- Recognized in positive client reviews across Google and other platforms.", 8.5, 11);
  y -= 6;

  pushLine("SKILLS", 11, 14, true);
  for (const cat of skillCategories) {
    for (const wrapped of wrapText(`${cat.title}: ${cat.items.join(", ")}`, 94)) {
      pushLine(wrapped, 8.5, 11);
    }
  }

  const streamBody = entries
    .filter((entry) => entry.y > 28)
    .map(
      (entry) =>
        `BT /${entry.bold ? "F2" : "F1"} ${entry.size} Tf 48 ${entry.y} Td (${escapePdfText(entry.text)}) Tj ET`
    )
    .join("\n");

  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${Buffer.byteLength(streamBody, "utf8")} >>\nstream\n${streamBody}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, "utf8");
}

export async function GET() {
  const pdfBuffer = buildResumePdf();
  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Aditya-Pathak-Resume.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
