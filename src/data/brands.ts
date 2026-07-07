export interface BrandInfo {
  name: string;
  /** i18n key for the short description shown on cards */
  textKey: string;
  /** i18n key for the longer description on the Brands page */
  contentKey: string;
  /** cover image, relative to src/pictures */
  image: string;
  /** slider photos, relative to src/pictures */
  slider: string[];
  /** i18n key of the parts list array (Brands page tabs), if any */
  partsKey?: string;
}

export const BRANDS: BrandInfo[] = [
  {
    name: "SASAKI",
    textKey: "BrandsBox.SASAKI",
    contentKey: "BrandsPage.SASAKIText",
    image: "BrandsPictures/SASAKI.jpg",
    partsKey: "BrandsPage.SASAKIItem",
    slider: [
      "BrandsPictures/SASAKI/00.jpg",
      "BrandsPictures/SASAKI/01.jpg",
      "BrandsPictures/SASAKI/02.jpg",
      "BrandsPictures/SASAKI/03.jpg",
      "BrandsPictures/SASAKI/04.jpg",
      "BrandsPictures/SASAKI/05.jpg",
      "BrandsPictures/SASAKI/06.jpg",
    ],
  },
  {
    name: "NISHIOKA",
    textKey: "BrandsBox.NISHIOKA",
    contentKey: "BrandsPage.NISHIOKAText",
    image: "BrandsPictures/NISHIOKA.jpg",
    partsKey: "BrandsPage.NISHIOKAItem",
    slider: [
      "BrandsPictures/NISHIOKA/03.png",
      "BrandsPictures/NISHIOKA/04.jpg",
      "BrandsPictures/NISHIOKA/05.jpg",
      "BrandsPictures/NISHIOKA/06.jpg",
      "BrandsPictures/NISHIOKA/07.jpg",
      "BrandsPictures/NISHIOKA/08.jpg",
      "BrandsPictures/NISHIOKA/09.jpg",
      "BrandsPictures/NISHIOKA/10.jpg",
      "BrandsPictures/NISHIOKA/11.jpg",
      "BrandsPictures/NISHIOKA/12.jpg",
      "BrandsPictures/NISHIOKA/13.jpg",
      "BrandsPictures/NISHIOKA/14.jpg",
    ],
  },
  {
    name: "TOKAI",
    textKey: "BrandsBox.TOKAI",
    contentKey: "BrandsPage.TOKAIText",
    image: "BrandsPictures/TOKAI.jpg",
    partsKey: "BrandsPage.TOKAIItem",
    slider: [
      "BrandsPictures/TOKAI/01.jpg",
      "BrandsPictures/TOKAI/02.jpg",
      "BrandsPictures/TOKAI/03.jpg",
      "BrandsPictures/TOKAI/04.jpg",
      "BrandsPictures/TOKAI/05.jpg",
    ],
  },
  {
    name: "Taiwan Manufacturers",
    textKey: "BrandsBox.Taiwan",
    contentKey: "BrandsPage.TaiwanText",
    image: "BrandsPictures/Taiwan.png",
    slider: [
      "BrandsPictures/TOKAI/02.jpg",
      "BrandsPictures/NISHIOKA/08.jpg",
      "BrandsPictures/NISHIOKA/09.jpg",
      "BrandsPictures/TOKAI/03.jpg",
      "BrandsPictures/TOKAI/04.jpg",
      "BrandsPictures/TOKAI/05.jpg",
    ],
  },
];
