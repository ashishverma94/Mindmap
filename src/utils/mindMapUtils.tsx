import * as htmlToImage from "html-to-image";

type DownloadPNGProps = {
  containerRef: React.RefObject<HTMLDivElement>;
  fileName?: string;
};

export async function downloadPNG({ containerRef, fileName = "mindmap.png" }: DownloadPNGProps) {
  if (!containerRef.current) return;

  try {
    const dataUrl = await htmlToImage.toPng(containerRef.current, {
      backgroundColor: "black",
      pixelRatio: 2,
    });

    const link = document.createElement("a");
    link.download = fileName;
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error("Failed to download image:", err);
  }
}
