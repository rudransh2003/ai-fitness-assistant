import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function exportElementToPDF(elementId: string, filename = 'plan.pdf') {
  const el = document.getElementById(elementId)
  if (!el) throw new Error('Element not found')
  const canvas = await html2canvas(el, { scale: 2, backgroundColor: null })
  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF('p', 'mm', 'a4')
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const imgProps = (pdf as any).getImageProperties(imgData)
  const ratio = Math.min(pageWidth / imgProps.width, pageHeight / imgProps.height)
  const w = imgProps.width * ratio
  const h = imgProps.height * ratio
  pdf.addImage(imgData, 'PNG', (pageWidth - w) / 2, 10, w, h)
  pdf.save(filename)
}
