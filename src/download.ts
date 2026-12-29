/** Hands a file to the browser's download. */
export function download(content: string | Blob, name: string, type: string) {
  const file = new File([content], name, { type })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = file.name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return file
}
