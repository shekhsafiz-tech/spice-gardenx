export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  image: string
  tag: string
}

export const menuItems: MenuItem[] = [
  {
    id: 'paneer-makhani',
    name: 'Paneer Makhani',
    description:
      'Cottage cheese simmered in a velvety tomato and cashew gravy, finished with fresh cream and a whisper of fenugreek.',
    price: 340,
    image: '/images/paneer.png',
    tag: 'Chef\u2019s Signature',
  },
  {
    id: 'dal-makhani',
    name: 'Dal Makhani',
    description:
      'Black lentils slow-cooked overnight on a charcoal flame with butter and aromatic spices for a rich, silky finish.',
    price: 280,
    image: '/images/dal.png',
    tag: 'Slow Cooked',
  },
  {
    id: 'veg-biryani',
    name: 'Royal Vegetable Biryani',
    description:
      'Fragrant saffron basmati layered with garden vegetables, caramelised onions and mint, sealed and dum-cooked.',
    price: 360,
    image: '/images/biryani.png',
    tag: 'Dum Style',
  },
  {
    id: 'assorted-naan',
    name: 'Assorted Naan Basket',
    description:
      'Hand-stretched tandoor breads \u2014 butter naan, garlic naan and laccha paratha brushed with pure ghee.',
    price: 180,
    image: '/images/naan.png',
    tag: 'Tandoor Fresh',
  },
  {
    id: 'gulab-jamun',
    name: 'Kesar Gulab Jamun',
    description:
      'Golden milk dumplings soaked in saffron and cardamom syrup, crowned with slivered pistachio and rose.',
    price: 160,
    image: '/images/gulab-jamun.png',
    tag: 'Dessert',
  },
  {
    id: 'royal-thali',
    name: 'Spice Garden Royal Thali',
    description:
      'A curated feast of seasonal curries, breads, rice, salads and dessert served on a traditional brass platter.',
    price: 550,
    image: '/images/platter.png',
    tag: 'Signature Feast',
  },
]
