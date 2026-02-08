// Website content data

export const menuItems = [
  { id: 'home', label: 'Home', path: '/' },
  {
    id: 'categories',
    label: 'Categories',
    children: [
      { id: 'travels', label: 'Travels', path: '/travels' },
      { id: 'interiors', label: 'Interiors', path: '/interiors' },
      { id: 'personal-development', label: 'Personal development', path: '/personal-development' },
      { id: 'healthy-food', label: 'Healthy food', path: '/healthy-food' },
    ],
  },
  { id: 'gallery', label: 'Gallery', path: '/gallery' },
  { id: 'about', label: 'About me', path: '/about' },
  { id: 'cooperation', label: 'Cooperation', path: '/cooperation' },
];

export const categories = [
  {
    id: 'travels',
    title: 'Travels',
    description: 'Ut at felis pulvinar, volutpat eros et, egestas purus. Integer id velit ac sem porttitor pulvinar. Cras varius quam ac tortor vehicula molestie. Nunc at mauris at tortor pretium vestibulum.',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=800&fit=crop',
    path: '/travels',
  },
  {
    id: 'interiors',
    title: 'Interiors',
    description: 'Ut at felis pulvinar, volutpat eros et, egestas purus. Integer id velit ac sem porttitor pulvinar. Cras varius quam ac tortor vehicula molestie. Nunc at mauris at tortor pretium vestibulum.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&h=800&fit=crop',
    path: '/interiors',
  },
  {
    id: 'personal-development',
    title: 'Personal development',
    description: 'Ut at felis pulvinar, volutpat eros et, egestas purus. Integer id velit ac sem porttitor pulvinar. Cras varius quam ac tortor vehicula molestie. Nunc at mauris at tortor pretium vestibulum.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&h=800&fit=crop',
    path: '/personal-development',
  },
  {
    id: 'healthy-food',
    title: 'Healthy food',
    description: 'Ut at felis pulvinar, volutpat eros et, egestas purus. Integer id velit ac sem porttitor pulvinar. Cras varius quam ac tortor vehicula molestie. Nunc at mauris at tortor pretium vestibulum.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=800&fit=crop',
    path: '/healthy-food',
  },
];

export const articles = [
  {
    id: 1,
    title: '15 ways to start eating healthy',
    date: '24 August 2022',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio a enim finibus feugiat non non nunc. Donec ornare quam ut urna porttitor, nec egestas dolor porta. Fusce auctor venenatis',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop',
    category: 'healthy-food',
    path: '/article/15-ways-to-start-eating-healthy',
  },
  {
    id: 2,
    title: 'Healthy and sweet substitutes',
    date: '24 August 2022',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio a enim finibus feugiat non non nunc. Donec ornare quam ut urna porttitor, nec egestas dolor porta. Fusce auctor venenatis',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop',
    category: 'healthy-food',
    path: '/article/healthy-and-sweet-substitutes',
  },
  {
    id: 3,
    title: 'A healthy lunch in 15 minutes',
    date: '24 August 2022',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio a enim finibus feugiat non non nunc. Donec ornare quam ut urna porttitor, nec egestas dolor porta. Fusce auctor venenatis',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
    category: 'healthy-food',
    path: '/article/a-healthy-lunch-in-15-minutes',
  },
  {
    id: 4,
    title: 'My trip to the Philippines',
    date: '24 August 2022',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio a enim finibus feugiat non non nunc. Donec ornare quam ut urna porttitor, nec egestas dolor porta. Fusce auctor venenatis',
    image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=600&h=400&fit=crop',
    category: 'travels',
    path: '/article/my-trip-to-the-philippines',
  },
];

export const popularArticles = [
  {
    id: 5,
    title: '10 tips for better sleep',
    date: '20 August 2022',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio a enim finibus feugiat non non nunc.',
    image: 'https://images.unsplash.com/photo-1515823064460-29ed0d05ebda?w=600&h=400&fit=crop',
    category: 'personal-development',
    path: '/article/10-tips-for-better-sleep',
  },
  {
    id: 6,
    title: 'Morning routine for productivity',
    date: '18 August 2022',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio a enim finibus feugiat non non nunc.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&h=400&fit=crop',
    category: 'personal-development',
    path: '/article/morning-routine-for-productivity',
  },
  {
    id: 7,
    title: 'Best interior design trends',
    date: '15 August 2022',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio a enim finibus feugiat non non nunc.',
    image: 'https://images.unsplash.com/photo-1618221195710-d75d518d4af?w=600&h=400&fit=crop',
    category: 'interiors',
    path: '/article/best-interior-design-trends',
  },
  {
    id: 8,
    title: 'Healthy breakfast ideas',
    date: '10 August 2022',
    excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean sit amet pulvinar sem. Nullam vel accumsan dui. Fusce quis odio a enim finibus feugiat non non nunc.',
    image: 'https://images.unsplash.com/photo-1525351484343-2b609625a0b?w=600&h=400&fit=crop',
    category: 'healthy-food',
    path: '/article/healthy-breakfast-ideas',
  },
];

export const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop', alt: 'Lifestyle 1' },
  { id: 2, src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=600&fit=crop', alt: 'Lifestyle 2' },
  { id: 3, src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop', alt: 'Lifestyle 3' },
  { id: 4, src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop', alt: 'Lifestyle 4' },
  { id: 5, src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop', alt: 'Lifestyle 5' },
  { id: 6, src: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&h=600&fit=crop', alt: 'Lifestyle 6' },
];

export const aboutContent = {
  title: 'What is this blog about?',
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam aliquam dui ac nunc egestas interdum. Suspendisse dapibus luctus dolor quis dignissim. Proin ac auctor nibh. Mauris sed urna id elit dictum suscipit. Maecenas hendrerit mollis ligula vel lacinia. Donec tellus nisi, dignissim ut massa at, aliquet posuere augue. Phasellus dapibus libero purus, quis gravida nulla pulvinar at.\n\nMorbi porttitor eros magna, convallis vehicula sapien gravida nec. Praesent facilisis elit varius metus fermentum euismod. Phasellus vulputate nunc mi, eget rutrum enim posuere vitae.',
  image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop',
};

export const philosophyContent = {
  title: 'My philosophy',
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer rutrum libero nec odio vulputate, sed finibus nisl lobortis. Morbi justo arcu, viverra venenatis maximus ut, sagittis in diam. Phasellus sollicitudin euismod auctor. Etiam ornare, felis et molestie maximus, ex dolor cursus eros, non gravida lorem turpis congue eros. Nam molestie odio leo, et lacinia augue varius at. Aliquam elementum lorem eu massa semper, ac volutpat lectus sagittis. Pellentesque faucibus massa ac elit mollis, et pretium ligula elementum. Nullam vel fringilla nisi, in tincidunt dui. Curabitur ac arcu ligula. Vestibulum sed dui euismod, dapibus ex ac, porta leo. Nulla a ipsum mattis, facilisis urna nec, rhoncus elit.',
  images: [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=600&fit=crop',
  ],
};
