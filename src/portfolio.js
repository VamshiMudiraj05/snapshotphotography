import hero from '../Assets/DSzoINIEgvt-05.jpg';
import bridalPortrait from '../Assets/C_X3iYLvtgt-01.jpg';
import bridalSpotlight from '../Assets/C_X3iYLvtgt-03.jpg';
import fieldPortrait from '../Assets/DamXL2Jx_vd-01.jpg';
import watersidePortrait from '../Assets/DUvOXiGEqQY-01.jpg';
import eveningStill from '../Assets/Dah-k_zyTRA-01.jpg';
import bridalGarden from '../Assets/C_X3iYLvtgt-07.jpg';
import ceremony from '../Assets/DUDRv6tEp_R-01.jpg';
import beginningFilm from '../Assets/DamXL2Jx_vd.mp4';
import eveningFilm from '../Assets/Dah-k_zyTRA.mp4';
import preWeddingFilm from '../Assets/DUvOXiGEqQY.mp4';

export { hero };

export const collections = [
  {
    id: 'weddings',
    title: 'Weddings & engagements',
    category: 'Wedding photography',
    description: 'From getting ready and the ceremony to family portraits and the celebrations in between.',
    backdrop: bridalSpotlight,
    photos: [
      { src: bridalPortrait, title: 'Bride in a blue saree under warm portrait lighting' },
      { src: bridalSpotlight, title: 'Bridal profile lit by a blue spotlight' },
      { src: bridalGarden, title: 'Bridal portrait in the garden' },
      { src: ceremony, title: 'Wedding ceremony photographs' },
    ],
  },
  {
    id: 'pre-wedding',
    title: 'Pre-wedding shoots',
    category: 'Photography & film',
    description: 'Plan a shoot around a location, time of day, and mood that feel right for you. Choose stills, a short film, or both.',
    backdrop: fieldPortrait,
    photos: [
      { src: fieldPortrait, title: 'Couple embracing in a green field' },
      { src: watersidePortrait, title: 'A couple in vivid pink and blue beside the water' },
      { src: hero, title: 'An engaged couple smiling together outdoors' },
    ],
  },
];

export const films = [
  { title: 'Happiness of New Beginning', src: beginningFilm, poster: fieldPortrait },
  { title: 'Niluvanivvade Pranam', src: eveningFilm, poster: eveningStill },
  { title: 'Pre-wedding film', src: preWeddingFilm, poster: watersidePortrait },
];
