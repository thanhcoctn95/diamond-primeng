// Dữ liệu demo trang UI Kit / Media (theo diamond.primeng.dev/uikit/media)

export interface UikitTrack {
  title: string;
  artist: string;
  image: string;
}

export interface UikitPhoto {
  src: string;
  alt: string;
}

export const CAROUSEL_TITLE = 'Last Played';

export const LAST_PLAYED: UikitTrack[] = [
  { title: 'Velvet Haze', artist: 'Aurora Skies', image: 'https://plus.unsplash.com/premium_photo-1721310985165-4e6e63d5e7a1?w=200&h=200&fit=crop&auto=format' },
  { title: 'Dissolve', artist: 'Phantom Echo', image: 'https://images.unsplash.com/photo-1711054824441-064a99073a0b?w=200&h=200&fit=crop&auto=format' },
  { title: 'Still Life', artist: 'Glass Animals', image: 'https://images.unsplash.com/photo-1651443039959-582bbea6be6a?w=200&h=200&fit=crop&auto=format' },
  { title: 'Bloom', artist: 'Petal Storm', image: 'https://plus.unsplash.com/premium_photo-1748180936767-e1ce9b2374fa?w=200&h=200&fit=crop&auto=format' },
  { title: 'Refraction', artist: 'Prism Collective', image: 'https://images.unsplash.com/photo-1651443146979-4cf9a27dcade?w=200&h=200&fit=crop&auto=format' },
  { title: 'Ivory', artist: 'Soft Landing', image: 'https://images.unsplash.com/photo-1531777992189-ad52457fbe93?w=200&h=200&fit=crop&auto=format' },
];

export const IMAGE_DEMO: UikitPhoto = { src: 'https://picsum.photos/id/10/1200/800', alt: 'image' };

export const GALLERY_PHOTOS: UikitPhoto[] = [
  { src: 'https://picsum.photos/id/10/1200/800', alt: 'Photo 1' },
  { src: 'https://picsum.photos/id/11/800/1200', alt: 'Photo 2' },
  { src: 'https://picsum.photos/id/15/1400/700', alt: 'Photo 3' },
  { src: 'https://picsum.photos/id/16/700/1050', alt: 'Photo 4' },
  { src: 'https://picsum.photos/id/17/1000/1000', alt: 'Photo 5' },
  { src: 'https://picsum.photos/id/18/1300/650', alt: 'Photo 6' },
  { src: 'https://picsum.photos/id/19/600/1200', alt: 'Photo 7' },
  { src: 'https://picsum.photos/id/20/1200/900', alt: 'Photo 8' },
  { src: 'https://picsum.photos/id/27/750/1125', alt: 'Photo 9' },
  { src: 'https://picsum.photos/id/28/1400/800', alt: 'Photo 10' },
  { src: 'https://picsum.photos/id/29/800/1100', alt: 'Photo 11' },
  { src: 'https://picsum.photos/id/36/1100/700', alt: 'Photo 12' },
  { src: 'https://picsum.photos/id/37/650/1300', alt: 'Photo 13' },
  { src: 'https://picsum.photos/id/39/1200/750', alt: 'Photo 14' },
  { src: 'https://picsum.photos/id/42/900/1200', alt: 'Photo 15' },
  { src: 'https://picsum.photos/id/43/1300/800', alt: 'Photo 16' },
  { src: 'https://picsum.photos/id/47/700/1400', alt: 'Photo 17' },
  { src: 'https://picsum.photos/id/48/1000/800', alt: 'Photo 18' },
  { src: 'https://picsum.photos/id/49/800/1000', alt: 'Photo 19' },
  { src: 'https://picsum.photos/id/50/1400/600', alt: 'Photo 20' },
  { src: 'https://picsum.photos/id/52/600/900', alt: 'Photo 21' },
  { src: 'https://picsum.photos/id/53/1200/1200', alt: 'Photo 22' },
  { src: 'https://picsum.photos/id/54/900/600', alt: 'Photo 23' },
  { src: 'https://picsum.photos/id/55/750/1000', alt: 'Photo 24' },
  { src: 'https://picsum.photos/id/56/1100/800', alt: 'Photo 25' },
  { src: 'https://picsum.photos/id/57/1400/900', alt: 'Photo 26' },
  { src: 'https://picsum.photos/id/58/850/1275', alt: 'Photo 27' },
  { src: 'https://picsum.photos/id/59/1000/600', alt: 'Photo 28' },
  { src: 'https://picsum.photos/id/60/600/1000', alt: 'Photo 29' },
  { src: 'https://picsum.photos/id/64/1300/1300', alt: 'Photo 30' },
];
