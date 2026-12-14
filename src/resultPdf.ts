import { jsPDF } from 'jspdf';

export type PdfRecommendation = {
  rank: number;
  name: string;
  category: string;
  match: number;
  description: string;
  reason: string;
  keywords: string[];
};

export type PdfAnswer = {
  question: string;
  answer: string;
};

export type ResultPdfData = {
  name: string;
  username: string;
  recommendations: PdfRecommendation[];
  answers: PdfAnswer[];
};

type RGB = [number, number, number];

const NAVY: RGB = [17, 38, 50];
const GREEN: RGB = [109, 149, 115];
const GREEN_SOFT: RGB = [233, 241, 232];
const MUTED: RGB = [96, 112, 118];
const LINE: RGB = [214, 223, 217];
const PAPER: RGB = [248, 247, 243];

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 18;
const CONTENT_W = PAGE_W - MARGIN * 2;
const BOTTOM_LIMIT = PAGE_H - 22;

// Font standar PDF tidak memuat tanda kutip melengkung, jadi disederhanakan.
const clean = (text: string) =>
  text
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00A0/g, ' ');

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'peserta';

export async function downloadResultPdf(data: ResultPdfData) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  let y = 0;

  const setText = (color: RGB, size: number, style: 'normal' | 'bold' = 'normal') => {
    doc.setTextColor(color[0], color[1], color[2]);
    doc.setFontSize(size);
    doc.setFont('helvetica', style);
  };

  const lines = (text: string, width: number, size: number, style: 'normal' | 'bold' = 'normal') => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
    return doc.splitTextToSize(clean(text), width) as string[];
  };

  const ensureSpace = (height: number) => {
    if (y + height > BOTTOM_LIMIT) {
      doc.addPage();
      y = MARGIN;
    }
  };

  // Kop halaman pertama
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, PAGE_W, 40, 'F');
  doc.setFillColor(...GREEN);
  doc.rect(0, 40, PAGE_W, 1.6, 'F');
  setText([255, 255, 255], 22, 'bold');
  doc.text('temu', MARGIN, 20);
  setText([190, 215, 190], 9);
  doc.text('Survei Minat UKM / UKK', MARGIN, 27);
  doc.text('UIN Sunan Gunung Djati Bandung', MARGIN, 32);
  setText([190, 215, 190], 8, 'bold');
  doc.text('HASIL SURVEI', PAGE_W - MARGIN, 20, { align: 'right' });

  y = 54;
  setText(NAVY, 19, 'bold');
  doc.text('Hasil Rekomendasi UKM / UKK', MARGIN, y);
  y += 8;

  // Identitas peserta
  const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const identity: Array<[string, string]> = [
    ['Nama', data.name],
    ['Username', `@${data.username}`],
    ['Tanggal survei', today],
    ['Jumlah jawaban', `${data.answers.length} pertanyaan`],
  ];
  const boxH = identity.length * 7 + 8;
  doc.setFillColor(...PAPER);
  doc.setDrawColor(...LINE);
  doc.roundedRect(MARGIN, y, CONTENT_W, boxH, 2.5, 2.5, 'FD');
  identity.forEach(([label, value], index) => {
    const rowY = y + 8 + index * 7;
    setText(MUTED, 9);
    doc.text(label, MARGIN + 6, rowY);
    setText(NAVY, 10, 'bold');
    doc.text(clean(value), MARGIN + 44, rowY);
  });
  y += boxH + 12;

  // Top 3
  setText(NAVY, 13, 'bold');
  doc.text('Top 3 Rekomendasi untuk Anda', MARGIN, y);
  y += 3;
  doc.setDrawColor(...GREEN);
  doc.setLineWidth(0.6);
  doc.line(MARGIN, y, MARGIN + 22, y);
  doc.setLineWidth(0.2);
  y += 7;

  data.recommendations.forEach((rec) => {
    const innerW = CONTENT_W - 12;
    const textW = innerW - 30;
    const descLines = lines(rec.description, innerW, 9);
    const reasonLines = lines(rec.reason, innerW - 6, 9);
    const keywordLines = lines(`Kata kunci: ${rec.keywords.join(', ')}`, innerW, 8.5);

    const cardH =
      8 + // atas
      7 + // nama
      5 + // kategori
      6 + // bar
      descLines.length * 4.4 + 4 +
      6 + reasonLines.length * 4.4 + 6 +
      keywordLines.length * 4 + 6;

    ensureSpace(cardH + 6);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...LINE);
    doc.roundedRect(MARGIN, y, CONTENT_W, cardH, 3, 3, 'FD');

    // Badge peringkat
    doc.setFillColor(...(rec.rank === 1 ? NAVY : GREEN));
    doc.circle(MARGIN + 11, y + 12, 5.2, 'F');
    setText([255, 255, 255], 11, 'bold');
    doc.text(String(rec.rank), MARGIN + 11, y + 13.6, { align: 'center' });

    // Nama + kategori
    const leftX = MARGIN + 21;
    setText(GREEN, 7.5, 'bold');
    doc.text(rec.rank === 1 ? 'REKOMENDASI UTAMA' : 'REKOMENDASI ALTERNATIF', leftX, y + 8);
    setText(NAVY, 13.5, 'bold');
    doc.text(clean(rec.name), leftX, y + 14.5, { maxWidth: textW });
    setText(MUTED, 9);
    doc.text(clean(rec.category), leftX, y + 19.5);

    // Persentase
    setText(NAVY, 17, 'bold');
    doc.text(`${rec.match}%`, MARGIN + CONTENT_W - 6, y + 14, { align: 'right' });
    setText(MUTED, 7.5);
    doc.text('kecocokan', MARGIN + CONTENT_W - 6, y + 18.5, { align: 'right' });

    // Bar kecocokan
    const barY = y + 24;
    doc.setFillColor(...LINE);
    doc.roundedRect(MARGIN + 6, barY, innerW, 2, 1, 1, 'F');
    doc.setFillColor(...GREEN);
    doc.roundedRect(MARGIN + 6, barY, (innerW * Math.max(2, rec.match)) / 100, 2, 1, 1, 'F');

    let cy = barY + 8;
    setText([60, 78, 84], 9);
    doc.text(descLines, MARGIN + 6, cy);
    cy += descLines.length * 4.4 + 3;

    // Kotak alasan
    const reasonBoxH = 6 + reasonLines.length * 4.4 + 2;
    doc.setFillColor(...GREEN_SOFT);
    doc.roundedRect(MARGIN + 6, cy, innerW, reasonBoxH, 2, 2, 'F');
    setText(GREEN, 8, 'bold');
    doc.text('KENAPA MASUK TOP 3', MARGIN + 9, cy + 5);
    setText([45, 62, 56], 9);
    doc.text(reasonLines, MARGIN + 9, cy + 10);
    cy += reasonBoxH + 5;

    setText(MUTED, 8.5);
    doc.text(keywordLines, MARGIN + 6, cy);

    y += cardH + 6;
  });

  // Ringkasan jawaban
  ensureSpace(24);
  y += 4;
  setText(NAVY, 13, 'bold');
  doc.text('Ringkasan Jawaban Anda', MARGIN, y);
  y += 3;
  doc.setDrawColor(...GREEN);
  doc.setLineWidth(0.6);
  doc.line(MARGIN, y, MARGIN + 22, y);
  doc.setLineWidth(0.2);
  y += 7;

  data.answers.forEach((item, index) => {
    const qLines = lines(`${index + 1}. ${item.question}`, CONTENT_W, 8.5, 'bold');
    const aLines = lines(`Jawaban: ${item.answer}`, CONTENT_W - 5, 8.5);
    const rowH = qLines.length * 4 + aLines.length * 4 + 4;
    ensureSpace(rowH);

    setText(NAVY, 8.5, 'bold');
    doc.text(qLines, MARGIN, y);
    y += qLines.length * 4;
    setText(GREEN, 8.5);
    doc.text(aLines, MARGIN + 5, y);
    y += aLines.length * 4 + 3;

    doc.setDrawColor(...LINE);
    doc.line(MARGIN, y - 1.5, MARGIN + CONTENT_W, y - 1.5);
  });

  // Catatan
  const note =
    'Rekomendasi ini adalah titik awal, bukan batas pilihan. Hadiri kegiatan penerimaan anggota, berdiskusilah dengan anggota UKM, dan kenali suasananya secara langsung. Anda dapat memilih lebih dari satu UKM.';
  const noteLines = lines(note, CONTENT_W - 12, 9);
  const noteH = noteLines.length * 4.4 + 14;
  y += 4;
  ensureSpace(noteH);
  doc.setFillColor(...NAVY);
  doc.roundedRect(MARGIN, y, CONTENT_W, noteH, 3, 3, 'F');
  setText([190, 215, 190], 8, 'bold');
  doc.text('CATATAN', MARGIN + 6, y + 7);
  setText([255, 255, 255], 9);
  doc.text(noteLines, MARGIN + 6, y + 13);

  // Footer semua halaman
  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page += 1) {
    doc.setPage(page);
    doc.setDrawColor(...LINE);
    doc.line(MARGIN, PAGE_H - 15, PAGE_W - MARGIN, PAGE_H - 15);
    setText(MUTED, 8);
    doc.text('Temu UKM UIN SGD Bandung  |  (c) 2026', MARGIN, PAGE_H - 10);
    doc.text(`Halaman ${page} dari ${totalPages}`, PAGE_W - MARGIN, PAGE_H - 10, { align: 'right' });
  }

  const filename = `Hasil-Survei-UKM-${slugify(data.username)}.pdf`;

  // Pratinjau di Claude menyimpan file lewat izin "downloads". Di browser biasa (Vercel, lokal)
  // bagian ini dilewati dan file langsung diunduh dengan doc.save().
  type ClaudeDownloads = { save: (request: { filename: string; data: Blob }) => Promise<unknown> };
  const runtime = (window as unknown as { claude?: { use?: (name: string) => Promise<ClaudeDownloads | null> } }).claude;
  const downloads = runtime?.use ? await runtime.use('downloads').catch(() => null) : null;
  if (downloads) {
    await downloads.save({ filename, data: doc.output('blob') }).catch(() => undefined);
    return;
  }

  doc.save(filename);
}
