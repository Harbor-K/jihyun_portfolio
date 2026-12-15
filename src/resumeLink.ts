// Harbor's CV. The header's Resume button and the footer's 이력서 link both read this, so a new CV only needs the PDF
// address put back here.
// Dec 15, 2026 (Harbor: "레주메 클릭하면 PDF 바로 다운받을 수 있게, 김지현 - 이력서"): the Korean one-page resume, exported
// from the Google Doc tab 'Copy of 한국어_인바디' and kept in harbor-pf/assets/resume/. It downloads as RESUME_FILE.
// When there is a file: the click fetches it and saves it as RESUME_FILE; if that fails it falls back to the file's own
// address. Cmd/Ctrl/Shift-click keeps the browser's own behaviour. Empty RESUME_URL = buttons do nothing.
export const RESUME_URL = 'https://raw.githubusercontent.com/Harbor-K/harbor-pf/main/assets/resume/Jihyun_Kim_Resume_KO.pdf'
export const RESUME_FILE = '김지현 - 이력서.pdf'

type ClickLike = { preventDefault(): void; metaKey?: boolean; ctrlKey?: boolean; shiftKey?: boolean; altKey?: boolean }

export function downloadResume(e: ClickLike) {
  if (!RESUME_URL) { e.preventDefault(); return } // no file yet: do nothing
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  fetch(RESUME_URL)
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.blob() })
    .then(b => {
      const url = URL.createObjectURL(new Blob([b], { type: 'application/pdf' }))
      const a = document.createElement('a')
      a.href = url
      a.download = RESUME_FILE
      a.style.display = 'none'
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 10000)
    })
    .catch(() => { window.location.href = RESUME_URL })
}
