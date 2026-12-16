import PDFDocument from 'pdfkit';
import fs from 'fs';

const OUT_PDF = '/Volumes/Extreme Pro/00-Younes Ouchahid/Single Visual/portfolio/public/Younes_Ouchahid_CV.pdf';

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 42, bottom: 42, left: 46, right: 46 },
  info: {
    Title: 'Younes Ouchahid — Filmmaker, Video Editor & Creative Director',
    Author: 'Younes Ouchahid',
  },
});

doc.pipe(fs.createWriteStream(OUT_PDF));

const DARK = '#110D0E';
const MUTED = '#5C5557';
const ACCENT = '#DF2929';
const RULE = '#F0E2E2';

// Header
doc.fillColor(ACCENT).font('Helvetica-Bold').fontSize(8.5).text('SINGLE VISUAL  //  CASABLANCA, MOROCCO', 46, 42, { characterSpacing: 1.5 });
doc.fillColor(DARK).font('Helvetica-Bold').fontSize(24).text('YOUNES OUCHAHID', 46, 56);
doc.fillColor(MUTED).font('Helvetica').fontSize(11).text('Filmmaker, Video Editor & Creative Director  ·  Technicien Audiovisuel', 46, 84);

// Contact bar
doc.fillColor(DARK).font('Helvetica').fontSize(8.5)
  .text('Ouchahidyounsse5@gmail.com   |   +212 628 893 253   |   LinkedIn: Younes Ouchahid   |   IG: @single.edt', 46, 104);

doc.moveTo(46, 122).lineTo(549, 122).lineWidth(1).strokeColor(DARK).stroke();

let y = 136;

function sectionTitle(title) {
  if (y > 740) {
    doc.addPage();
    y = 46;
  }
  doc.fillColor(ACCENT).font('Helvetica-Bold').fontSize(9.5).text(title.toUpperCase(), 46, y, { characterSpacing: 1.2 });
  y += 14;
  doc.moveTo(46, y).lineTo(549, y).lineWidth(0.5).strokeColor(RULE).stroke();
  y += 8;
}

// Profile
sectionTitle('Profile / À propos');
doc.fillColor(DARK).font('Helvetica').fontSize(9.2).text(
  "Passionate filmmaker, video editor, and visual storyteller with 6+ years of experience crafting engaging social media content, commercial films, event recaps, and live broadcasts (OBS / vMix). Third-year Audiovisual student at IHB Art Media and former video editing intern at Radio 2M.",
  46, y, { width: 503, lineGap: 2 }
);
y = doc.y + 14;

// Education & Certifications
sectionTitle('Education & Certifications');
const edu = [
  ['3rd Year — Audiovisual Specialization', 'IHB Art Media, Casablanca (Current)'],
  ['Baccalauréat SVT', '2024'],
  ['Scriptwriting & Storytelling Certification', 'Formation en écriture de scénario — Narrative structure & audiovisual scripts'],
  ['2× Video Editing Certifications', 'Udemy — Post-production workflows & editing mastery'],
];
for (const [title, sub] of edu) {
  doc.fillColor(DARK).font('Helvetica-Bold').fontSize(9).text(`•  ${title}`, 46, y);
  doc.fillColor(MUTED).font('Helvetica').fontSize(8.5).text(sub, 58, y + 11, { width: 490 });
  y = doc.y + 6;
}
y += 6;

// Technical Skills
sectionTitle('Technical Skills & Software');
doc.fillColor(DARK).font('Helvetica-Bold').fontSize(8.8).text('Software & Live Tools: ', 46, y, { continued: true })
  .font('Helvetica').text('Adobe Premiere Pro, Adobe After Effects, Adobe Photoshop, OBS Studio, vMix');
y = doc.y + 4;
doc.fillColor(DARK).font('Helvetica-Bold').fontSize(8.8).text('Production: ', 46, y, { continued: true })
  .font('Helvetica').text('Cinematography, Video Editing, Motion Graphics, Live Broadcast, Sound Recording (Perchman), Scriptwriting');
y = doc.y + 4;
doc.fillColor(DARK).font('Helvetica-Bold').fontSize(8.8).text('Passions: ', 46, y, { continued: true })
  .font('Helvetica').text('Filmmaking, Photography, Video Games');
y = doc.y + 14;

// Professional Experience
sectionTitle('Professional Experience');
const exp = [
  ['2019 – Present', 'Filmmaker & Freelance Video Editor', '6+ years creating engaging video content, reels, and commercial edits for social platforms and brands.'],
  ['2026', 'CEMS Textile Series — Casablanca | Official Best Of', 'Filmed and edited the Official Best Of recap film for the CEMS Textile Series event in Casablanca.'],
  ['2026', 'DoubleTree by Hilton — Videographer & Editor', 'Video production and post-production for Happy Housekeeping Week.'],
  ['2026', 'Banque Populaire — Director / Videographer / Live Broadcast', 'Double Down Tournament: audiovisual direction, Best Of film, and live broadcast management (OBS / vMix).'],
  ['2026', 'Banque Populaire — Videographer & Editor', 'Morocco Gaming Expo (MGEX) in Rabat: event capture and post-production.'],
  ['2026', 'GeekMaroc — Director / Videographer / Editor', 'Documentary chronicling the preparation and execution of MGEX (pre, during, post).'],
  ['2026', 'SalesCopy — Videographer & Video Editor', 'Production and editing of high-converting marketing campaign and social promotional videos.'],
  ['2024 – 2025', 'Radio 2M — Video Editor', 'Editing broadcast and digital platform video content.'],
  ['2025', 'Tournoi MPL — Audience Coordinator', 'Managed audience logistics and live event coordination.'],
  ['2025', 'BrainBow Agency — Video Editor', 'Reportage edit for LabelVie and Trading Academy project edit for Atacadao.'],
  ['2025', 'Short Film — Polyvalent Audiovisual Technician', 'Served as clapper loader (clapman), boom operator (perchman), and sound engineer.'],
  ['2025', 'Film « Takhoune » (Short Film) — Assistant Sound & Camera', 'Assisted on-set video capture and sound recording.'],
  ['2024', 'AMC Association — Videographer & Video Editor', 'Event filming and associative content featuring VFX and motion graphics.'],
  ['2024', 'Yousa Services — Video Editor', 'Created and edited corporate and marketing video assets.'],
];

for (const [dates, role, desc] of exp) {
  if (y > 755) {
    doc.addPage();
    y = 46;
  }
  doc.fillColor(ACCENT).font('Helvetica-Bold').fontSize(8.2).text(dates, 46, y, { width: 82 });
  doc.fillColor(DARK).font('Helvetica-Bold').fontSize(9).text(role, 132, y, { width: 417 });
  doc.fillColor(MUTED).font('Helvetica').fontSize(8.4).text(desc, 132, doc.y + 1, { width: 417 });
  y = doc.y + 7;
}

doc.end();
console.log('Updated Younes_Ouchahid_CV.pdf');
