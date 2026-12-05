import fs from 'node:fs/promises';
import path from 'node:path';

/**
 * Generates a clean, valid single-page PDF resume with verified profile details
 * and explicit [To be confirmed] placeholders—zero fabricated credentials.
 */
function escapePdfText(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function buildPdfBuffer() {
  const lines = [
    { text: 'AKHIL DWIVEDI', size: 20, font: 'F2', x: 54, y: 748 },
    { text: 'Aspiring Web Developer | Tech Enthusiast', size: 11, font: 'F1', x: 54, y: 728 },
    { text: 'Bhopal, Madhya Pradesh, India | Email: akhildwivedi523@gmail.com | Phone: 9303417674', size: 9.5, font: 'F1', x: 54, y: 712 },
    { text: 'GitHub: github.com/akhildwivedi523-source | LinkedIn: linkedin.com/in/akhil-dwivedi-3b1386392', size: 9.2, font: 'F1', x: 54, y: 698 },

    { text: 'CAREER OBJECTIVE', size: 11.5, font: 'F2', x: 54, y: 672 },
    { text: 'To grow as a professional software developer, strengthen my technical abilities and create', size: 10, font: 'F1', x: 54, y: 655 },
    { text: 'innovative digital solutions that make a meaningful difference.', size: 10, font: 'F1', x: 54, y: 641 },

    { text: 'PROFILE SUMMARY', size: 11.5, font: 'F2', x: 54, y: 611 },
    { text: 'Aspiring Web Developer passionate about technology, creativity, and building useful digital', size: 10, font: 'F1', x: 54, y: 594 },
    { text: 'experiences. Focused on learning by building practical projects across frontend development,', size: 10, font: 'F1', x: 54, y: 580 },
    { text: 'UI/UX design, artificial intelligence, and modern web applications.', size: 10, font: 'F1', x: 54, y: 566 },

    { text: 'EDUCATION', size: 11.5, font: 'F2', x: 54, y: 536 },
    { text: 'LNCT (Official college name to be confirmed) - Bhopal, Madhya Pradesh, India', size: 10, font: 'F2', x: 54, y: 519 },
    { text: 'Degree: [To be confirmed] | Academic Year: [To be confirmed]', size: 10, font: 'F1', x: 54, y: 504 },

    { text: 'TECHNICAL SKILLS & AREAS OF INTEREST', size: 11.5, font: 'F2', x: 54, y: 474 },
    { text: 'Frontend: HTML, CSS, JavaScript (proficiency to be verified before publishing)', size: 10, font: 'F1', x: 54, y: 457 },
    { text: 'Programming: Python, Java, Scala', size: 10, font: 'F1', x: 54, y: 442 },
    { text: 'Database: SQL', size: 10, font: 'F1', x: 54, y: 427 },
    { text: 'Areas of Interest: Web Development, UI/UX Design, Artificial Intelligence, Machine Learning', size: 10, font: 'F1', x: 54, y: 412 },

    { text: 'FEATURED PROJECTS', size: 11.5, font: 'F2', x: 54, y: 382 },
    { text: '1. LNCT Connect - Campus Community Platform (Tech stack to be confirmed)', size: 10, font: 'F2', x: 54, y: 365 },
    { text: '   - Digital space for college students to connect, chat, and organize campus meetups.', size: 9.8, font: 'F1', x: 54, y: 350 },
    { text: '   - Designed with a responsive PWA interface and Emerald Fresh UI.', size: 9.8, font: 'F1', x: 54, y: 336 },

    { text: '2. Annolove - Dating Application Concept (Technology to be confirmed)', size: 10, font: 'F2', x: 54, y: 312 },
    { text: '   - Focused on meaningful connections through a modern, user-friendly interface.', size: 9.8, font: 'F1', x: 54, y: 297 },
    { text: '   - Explores modern branding, UX design, and promotional/marketing concepts.', size: 9.8, font: 'F1', x: 54, y: 283 },

    { text: 'EXPERIENCE, CERTIFICATIONS & ACHIEVEMENTS', size: 11.5, font: 'F2', x: 54, y: 253 },
    { text: 'Currently building my skills and exploring new opportunities. Update this template', size: 10, font: 'F1', x: 54, y: 236 },
    { text: 'with verified internships, certifications, workshops, and academic details before publishing.', size: 10, font: 'F1', x: 54, y: 222 },
  ];

  const streamCommands = [
    '0.02 0.59 0.41 RG',
    '1.5 w',
    '54 685 m 558 685 l S',
    '0.85 0.92 0.88 RG',
    '0.7 w',
    '54 628 m 558 628 l S',
    '54 553 m 558 553 l S',
    '54 491 m 558 491 l S',
    '54 399 m 558 399 l S',
    '54 270 m 558 270 l S',
    '0.07 0.14 0.11 rg',
  ];

  for (const line of lines) {
    streamCommands.push(
      `BT /${line.font} ${line.size} Tf ${line.x} ${line.y} Td (${escapePdfText(line.text)}) Tj ET`
    );
  }

  const stream = streamCommands.join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf8');
}

const outPath = path.resolve(process.cwd(), 'public', 'Akhil_Dwivedi_Resume.pdf');
await fs.mkdir(path.dirname(outPath), { recursive: true });
await fs.writeFile(outPath, buildPdfBuffer());
console.log(`Generated resume PDF at ${outPath}`);
