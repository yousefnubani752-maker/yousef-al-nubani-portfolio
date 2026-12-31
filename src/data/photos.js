/**
 * Portfolio Gallery Data — Yousef Al-Nubani
 * -----------------------------------------
 * All photos are stored locally in `public/photos/` and optimized for fast mobile loading.
 * Relative paths (`./photos/...`) work on both root domains and GitHub Pages subpaths.
 */

export const HERO_IMAGE = './photos/me/hero-camera.jpg';
export const ABOUT_PORTRAIT_IMAGE = './photos/me/portrait.jpg';

const FOOD_PHOTOS = Array.from({ length: 8 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `food-${num}`,
    titleEn: `Culinary Frame ${num}`,
    titleAr: `لقطة طعام ${num}`,
    category: 'food',
    imageUrl: `./photos/food/food-${num}.jpg`,
    descriptionEn: 'Food & culinary photography — Amman, Jordan.',
    descriptionAr: 'تصوير طعام ومخبوزات — عمّان، الأردن.',
  };
});

const PEOPLE_PHOTOS = Array.from({ length: 10 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `people-${num}`,
    titleEn: `Portrait Study ${num}`,
    titleAr: `بورتريه ${num}`,
    category: 'people',
    imageUrl: `./photos/people/people-${num}.jpg`,
    descriptionEn: 'Natural-light portrait photography — Amman, Jordan.',
    descriptionAr: 'تصوير أشخاص وبورتريه بإضاءة طبيعية — عمّان، الأردن.',
  };
});

const PLACES_PHOTOS = Array.from({ length: 9 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `places-${num}`,
    titleEn: `Urban Frame ${num}`,
    titleAr: `مكان ومشهد ${num}`,
    category: 'places',
    imageUrl: `./photos/places/places-${num}.jpg`,
    descriptionEn: 'Street & architectural photography — Amman, Jordan.',
    descriptionAr: 'تصوير شوارع وعمارة — عمّان، الأردن.',
  };
});

export const PHOTOS = [...FOOD_PHOTOS, ...PEOPLE_PHOTOS, ...PLACES_PHOTOS];
