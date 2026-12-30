import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { GeneratedBrief } from "@/modules/event-briefs/generate";

const RED = rgb(0.929, 0.125, 0.141);
const INK = rgb(0.086, 0.086, 0.086);
const MUTE = rgb(0.443, 0.412, 0.4);

export async function briefToPdf(brief: GeneratedBrief): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();
  const body = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  const margin = 54;
  let y = height - margin;

  const wrap = (text: string, font: typeof body, size: number, maxW: number): string[] => {
    const words = text.split(/\s+/);
    const lines: string[] = [];
    let line = "";
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (font.widthOfTextAtSize(test, size) > maxW && line) { lines.push(line); line = w; }
      else line = test;
    }
    if (line) lines.push(line);
    return lines;
  };

  // Header
  page.drawText("Events by Emlen", { x: margin, y, size: 16, font: bold, color: INK });
  page.drawText(".", { x: margin + bold.widthOfTextAtSize("Events by Emlen", 16), y, size: 16, font: bold, color: RED });
  y -= 24;
  page.drawText(brief.title.toUpperCase(), { x: margin, y, size: 22, font: bold, color: INK });
  y -= 16;
  page.drawText(`${brief.reference}  ·  Prepared for ${brief.preparedFor}  ·  ${brief.date}`, { x: margin, y, size: 9, font: body, color: MUTE });
  y -= 10;
  page.drawLine({ start: { x: margin, y }, end: { x: width - margin, y }, thickness: 1, color: rgb(0.93, 0.915, 0.894) });
  y -= 22;

  const maxW = width - margin * 2;
  for (const section of brief.sections) {
    if (y < margin + 70) break; // keep to one page
    page.drawText(section.heading.toUpperCase(), { x: margin, y, size: 9.5, font: bold, color: RED });
    y -= 15;
    for (const para of section.body) {
      for (const line of wrap(para, body, 10, maxW)) {
        if (y < margin + 48) break;
        page.drawText(line, { x: margin, y, size: 10, font: body, color: INK });
        y -= 14;
      }
    }
    y -= 8;
  }

  // Footer disclaimer
  for (const line of wrap(brief.disclaimer, body, 7.5, maxW)) {
    page.drawText(line, { x: margin, y: Math.max(y, margin), size: 7.5, font: body, color: MUTE });
    y -= 10;
  }

  return doc.save();
}
