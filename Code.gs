function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('수학의 책갈피 · 탐구보고서')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
