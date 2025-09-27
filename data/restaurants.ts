export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  cuisineType: string[];
  description: string;
  menu: MenuItem[];
}

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Pizza Palace',
    image: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.5,
    deliveryTime: '25-35 min',
    cuisineType: ['Italian', 'Pizza'],
    description: 'Authentic Italian pizzas with fresh ingredients',
    menu: [
      {
        id: '1-1',
        name: 'Margherita Pizza',
        description: 'Classic tomato sauce, mozzarella, and fresh basil',
        price: 12.99,
        image: 'https://images.pexels.com/photos/2619967/pexels-photo-2619967.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Pizza'
      },
      {
        id: '1-2',
        name: 'Pepperoni Pizza',
        description: 'Pepperoni with mozzarella cheese and tomato sauce',
        price: 15.99,
        image: 'https://images.pexels.com/photos/1435907/pexels-photo-1435907.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Pizza'
      },
      {
        id: '1-3',
        name: 'Caesar Salad',
        description: 'Fresh romaine lettuce with Caesar dressing and croutons',
        price: 8.99,
        image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Salad'
      }
    ]
  },
  {
    id: '2',
    name: 'Burger Barn',
    image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.3,
    deliveryTime: '20-30 min',
    cuisineType: ['American', 'Burgers'],
    description: 'Juicy burgers and crispy fries',
    menu: [
      {
        id: '2-1',
        name: 'Classic Cheeseburger',
        description: 'Beef patty with cheese, lettuce, tomato, and pickles',
        price: 11.99,
        image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Burgers'
      },
      {
        id: '2-2',
        name: 'Bacon Burger',
        description: 'Beef patty with bacon, cheese, and special sauce',
        price: 13.99,
        image: 'https://images.pexels.com/photos/1552641/pexels-photo-1552641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Burgers'
      },
      {
        id: '2-3',
        name: 'French Fries',
        description: 'Crispy golden fries with seasoning',
        price: 4.99,
        image: 'https://images.pexels.com/photos/115740/pexels-photo-115740.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Sides'
      }
    ]
  },
  {
    id: '3',
    name: 'Sushi Zen',
    image: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.7,
    deliveryTime: '30-45 min',
    cuisineType: ['Japanese', 'Sushi'],
    description: 'Fresh sushi and Japanese cuisine',
    menu: [
      {
        id: '3-1',
        name: 'Salmon Roll',
        description: 'Fresh salmon with rice and seaweed',
        price: 8.99,
        image: 'https://images.pexels.com/photos/357756/pexels-photo-357756.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Sushi'
      },
      {
        id: '3-2',
        name: 'California Roll',
        description: 'Crab, avocado, and cucumber roll',
        price: 7.99,
        image: 'https://images.pexels.com/photos/2098085/pexels-photo-2098085.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Sushi'
      },
      {
        id: '3-3',
        name: 'Miso Soup',
        description: 'Traditional Japanese soup with tofu and seaweed',
        price: 3.99,
        image: 'https://images.pexels.com/photos/5949888/pexels-photo-5949888.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Soup'
      }
    ]
  },
  {
    id: '4',
    name: 'Spice Garden',
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.4,
    deliveryTime: '35-50 min',
    cuisineType: ['Indian', 'Curry'],
    description: 'Authentic Indian spices and curries',
    menu: [
      {
        id: '4-1',
        name: 'Chicken Curry',
        description: 'Tender chicken in rich curry sauce',
        price: 14.99,
        image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Curry'
      },
      {
        id: '4-2',
        name: 'Naan Bread',
        description: 'Fresh baked Indian bread',
        price: 3.99,
        image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Bread'
      },
      {
        id: '4-3',
        name: 'Basmati Rice',
        description: 'Fragrant basmati rice',
        price: 2.99,
        image: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Rice'
      }
    ]
  },
  {
    id: '5',
    name: 'Taco Fiesta',
    image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.2,
    deliveryTime: '15-25 min',
    cuisineType: ['Mexican', 'Tacos'],
    description: 'Authentic Mexican tacos and burritos',
    menu: [
      {
        id: '5-1',
        name: 'Beef Tacos',
        description: 'Seasoned beef with fresh toppings',
        price: 9.99,
        image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Tacos'
      },
      {
        id: '5-2',
        name: 'Chicken Burrito',
        description: 'Grilled chicken with rice, beans, and salsa',
        price: 12.99,
        image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Burritos'
      },
      {
        id: '5-3',
        name: 'Guacamole',
        description: 'Fresh avocado dip with tortilla chips',
        price: 5.99,
        image: 'https://images.pexels.com/photos/1833349/pexels-photo-1833349.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Appetizers'
      }
    ]
  },
  {
    id: '6',
    name: 'Mediterranean Delight',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.6,
    deliveryTime: '25-40 min',
    cuisineType: ['Mediterranean', 'Healthy'],
    description: 'Fresh Mediterranean cuisine',
    menu: [
      {
        id: '6-1',
        name: 'Greek Salad',
        description: 'Fresh vegetables with feta cheese and olives',
        price: 10.99,
        image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Salads'
      },
      {
        id: '6-2',
        name: 'Hummus Plate',
        description: 'Creamy hummus with pita bread and vegetables',
        price: 8.99,
        image: 'https://images.pexels.com/photos/1321942/pexels-photo-1321942.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Appetizers'
      },
      {
        id: '6-3',
        name: 'Falafel Wrap',
        description: 'Crispy falafel with tahini sauce in pita',
        price: 11.99,
        image: 'https://images.pexels.com/photos/6275127/pexels-photo-6275127.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        category: 'Wraps'
      }
    ]
  }
];

export const cuisines = [
  { name: 'Pizza', icon: '🍕' },
  { name: 'Burgers', icon: '🍔' },
  { name: 'Sushi', icon: '🍣' },
  { name: 'Indian', icon: '🍛' },
  { name: 'Mexican', icon: '🌮' },
  { name: 'Mediterranean', icon: '🥙' },
  { name: 'Chinese', icon: '🥡' },
  { name: 'Thai', icon: '🍜' },
];