export default async function run(page) {
  await page.setViewportSize({ width: 1280, height: 640 });
  await page.goto('file:///C:/Users/Administrator/Downloads/apple-clone-main/apple-clone-main/.github/thumbnail/preview.html', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'C:\\Users\\Administrator\\Downloads\\apple-clone-main\\apple-clone-main\\.github\\thumbnail\\github-social-preview.png', fullPage: false });
  return { captured: true };
}
