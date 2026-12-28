export function getDatedResumeFilename(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `Swechchha_Sahu_Fullstack_Developer_${year}-${month}-${day}.pdf`;
}

export async function downloadResume(): Promise<void> {
  const filename = getDatedResumeFilename();
  try {
    const res = await fetch("/resume.pdf");
    if (!res.ok) throw new Error("Resume fetch failed");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch {
    // Fallback direct download if fetch fails
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}
