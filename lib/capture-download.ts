import html2canvas from 'html2canvas'

function replaceSvgsWithImages(root: HTMLElement) {
  root.querySelectorAll('svg').forEach((svg) => {
    const parent = svg.parentElement
    if (!parent) return

    const rect = svg.getBoundingClientRect()
    const width = rect.width || Number(svg.getAttribute('width')) || 120
    const height = rect.height || Number(svg.getAttribute('height')) || 120
    const serialized = new XMLSerializer().serializeToString(svg)
    const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(serialized)}`

    const img = document.createElement('img')
    img.src = dataUrl
    img.width = width
    img.height = height
    img.style.width = `${width}px`
    img.style.height = `${height}px`
    img.style.display = 'block'
    parent.replaceChild(img, svg)
  })
}

export async function downloadElementAsPng(element: HTMLElement, filename: string) {
  const canvas = await html2canvas(element, {
    backgroundColor: '#ffffff',
    scale: 2,
    logging: false,
    useCORS: true,
    allowTaint: true,
    onclone: (_clonedDoc, clonedElement) => {
      replaceSvgsWithImages(clonedElement)
    },
  })

  const png = canvas.toDataURL('image/png')
  const link = document.createElement('a')
  link.href = png
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
