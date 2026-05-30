import { jsPDF } from 'jspdf'

export function downloadSimplePdf(
  title: string,
  sections: Array<{ heading: string; lines: string[] }>,
) {
  const doc = new jsPDF()
  let y = 20

  doc.setFontSize(18)
  doc.text(title, 14, y)
  y += 10

  doc.setFontSize(10)
  doc.text(`Generated ${new Date().toLocaleString()}`, 14, y)
  y += 10

  sections.forEach((section) => {
    if (y > 260) {
      doc.addPage()
      y = 20
    }

    doc.setFontSize(13)
    doc.text(section.heading, 14, y)
    y += 7

    doc.setFontSize(10)
    section.lines.forEach((line) => {
      const wrapped = doc.splitTextToSize(line, 180)
      wrapped.forEach((row: string) => {
        if (y > 280) {
          doc.addPage()
          y = 20
        }
        doc.text(row, 14, y)
        y += 6
      })
    })

    y += 4
  })

  doc.save(`${title.toLowerCase().replace(/\s+/g, '-')}.pdf`)
}
