const parseMenu = lines => lines.trim().split('\n').map(line => line.trim().split('|'));

window.deLeelaMenu = {
  featured: [
    ['Tandoori starters', 'assets/tikka.jpg', 'A platter of grilled paneer and vegetables photographed at De Leela', '50% 52%'],
    ['Indo-Chinese', 'assets/indo-chinese.jpg', 'Indo-Chinese starters and fries on a sharing platter at De Leela', '50% 60%'],
    ['Punjabi mains', 'assets/dinner.jpg', 'A spread of breads and Indian curries at De Leela', '50% 48%']
  ],
  categories: {
    'Tandoor & momos': parseMenu(`
      Paneer Tikka|280
      Paneer Malai Tikka|300
      Paneer Achari Tikka|310
      Paneer Pudina Tikka|280
      Tandoori Veg Kebab|280
      Mushroom Tikka|250
      Peanut Seekh Kebab|250
      Haryali Tikka|299
      De Leela’s Chef Special Tandoori Platter|400
      Masala Soya Chaap|200
      Malai Soya Chaap|250
      Achari Soya Chaap|230
      Pudina Soya Chaap|225
      Stuffed Soya Chaap|290
      Veg Steamed Momo|90
      Veg Fried Momo|120
      Paneer Steamed Momo|140
      Kurkure Momo|140
      Tandoori Malai Momo|200
      Tandoori Momo|190
      Spicy Thukpa|190
      Veg Thukpa|190
      De Leela’s Chef Special Thukpa|250
    `),
    'Curries & paneer': parseMenu(`
      Daal Makhani|220
      Yellow Daal Tadka|200
      Black Daal Fry|190
      Daal Handi|210
      Dhaba Style Daal|190
      Rajma|240
      Amritsari Chole|250
      Chana Masala|290
      Kadhai Paneer|260
      Paneer Butter Masala|270
      Paneer Tikka Butter Masala|300
      Paneer Lababdar|290
      Paneer Do Pyaza|270
      Amritsari Paneer|300
      Matar Paneer|260
      Palak Paneer|260
      Shahi Paneer|280
      Paneer Methi Malai|290
      Paneer Bhurji|290
      Matar Mushroom Masala|270
      Mushroom Masala|290
      Kadhai Mushroom|290
      Mushroom Do Pyaza|260
      Creamy Mushroom|290
      Mushroom Tikka Butter Masala|300
      Palak Corn|250
      Methi Malai|250
      Aloo Gobhi|210
      Aloo Matar|210
      Mix Veg|210
      Malai Kofta|290
      Veg Kofta|260
      Gravy Chaap|180
      Rara Chaap|220
      De Leela’s Chef Special Veg Combo|350
    `),
    'Indo-Chinese': parseMenu(`
      Veg Noodles|120
      Hakka Noodles|170
      Chilli Garlic Noodles|160
      Schezwan Noodles|150
      Singapuri Noodles|160
      Hong Kong Noodles|180
      Cheese Noodles|160
      Cheese Garlic Noodles|190
      Veg Manchurian (Dry / Gravy)|150 / 170
      Cheese Chilli (Dry / Gravy)|220 / 240
      Mushroom Chilli|200
      Mushroom Salt & Pepper|190
      Paneer 65|240
      Honey Chilli Potato|150
      Honey Chilli Cauliflower|160
      Crispy Veggie|200
      Crispy Corn|210
      Mushroom Duplex|220
      Spring Roll|90
      Cheese Corn Roll|160
      Paneer Fingers|190
      De Leela’s Chef Special Chinese Platter|300
    `),
    'Rice & breads': parseMenu(`
      Plain Rice|120
      Jeera Rice|140
      Veg Pulao|180
      Kashmiri Pulao|190
      Hyderabadi Dum Biryani|280
      Soya Chaap Biryani|260
      Paneer Fried Rice|180
      Schezwan Fried Rice|150
      Veg Fried Rice|160
      Plain Tawa Roti|15
      Tandoori Roti|10
      Butter Tandoori Roti|15
      Plain Naan|30
      Butter Naan|45
      Garlic Naan|60
      Chilli Garlic Naan|65
      Missi Roti|35
      Makki Ki Roti (seasonal)|20
      Special Cheese Naan with Gravy|150
      Plain Papad|30
      Fried Papad|40
      Masala Papad|80
      Plain Curd|160
      Boondi Raita|90
      Jeera Raita|90
      Mix Veg Raita|120
      Pineapple Raita|150
      Mix Parantha|70
      Gobhi Parantha|60
      Aloo Parantha|50
      Paneer Parantha|120
      Cheese Parantha|90
      De Leela’s Chef Special Parantha|150
    `),
    'Pizza, pasta & snacks': parseMenu(`
      Green Salad|60
      Russian Salad|200
      Kuchumber Salad|60
      Sub Salad|80
      Peanut Masala Salad|99
      Manchow Soup|80
      Veg Soup|70
      Tomato Soup|80
      Lemon Coriander Soup|70
      Hot & Sour Soup|80
      Sweet Corn Soup|90
      Red Sauce Pasta|170
      White Sauce Pasta|180
      Mix Sauce Pasta|200
      Cheese Baked Pasta|280
      Veggie Fresh Pizza|230
      Farm House Pizza|350
      Makhani Paneer Pizza|350
      Margherita Pizza|350
      Cheese Corn Pizza|240
      De Leela’s Chef Special Pizza|400
      Chinese Sizzler|260
      Paneer Sizzler|350
      De Leela’s Chef Special Tandoori Sizzler|400
      Classic Aloo Tikki Burger|50
      Noodle Burger|50
      Cream Burger|60
      Cheesy Burger|140
      Maharaja Double Tikki Burger|150
      Paneer Burger|130
      Veg Grill Sandwich|120
      Paneer Grill Sandwich|150
      Makhani Grill Sandwich|160
      Paneer Tikka Sandwich|170
      Veg Club Sandwich|110
      Corn & Cheese Sandwich|150
      Double Cheese Club Sandwich|150
      Aloo Tikki Wrap|140
      Paneer Wrap|180
      Crispy Wrap|190
      Veggie Delite Wrap|130
      Falafel Wrap|190
      Plain Maggi|60
      Veggie Maggi|80
      Makhani Maggi|110
      Indian Tadka Maggi|70
      Cheese Maggi|120
      French Fries|80
      Masala Fries|100
      Salty Fries|100
      Peri-Peri Fries|110
      Cheese Jalapeno|200
    `),
    'Drinks & desserts': parseMenu(`
      Tea|30
      Masala Tea|40
      Lemon Tea|50
      Green Tea|70
      Hot Coffee|50
      Black Coffee|30
      Vanilla Coffee|80
      Hot Chocolate|90
      Iced Cola|50
      Mojito|80
      Lemon Ice Tea|80
      Peach Ice Tea|80
      Watermelon Ice Tea|80
      Fresh Lemon Soda|80
      Chilli Guava|80
      Orange Mojito|80
      Blueberry Mojito|80
      Blue Curacao Mojito|80
      Peach Mojito|80
      Bronze Mocktail|130
      Sprite|As per MRP
      7 Up|As per MRP
      Fanta|As per MRP
      Strawberry Shake|90
      Oreo Shake|90
      Butter Scotch Shake|90
      Vanilla Shake|90
      Cold Brew Coffee|90
      Chocolate Shake|90
      Blackcurrant Shake|90
      Pineapple Shake|90
      Mango Shake|90
      Banana Shake|90
      Plain Lassi|80
      Meethi Lassi|90
      Namkeen Lassi|90
      Masala Lassi|90
      Gulab Jamun (2 pcs)|60
      Shahi Thandi Kheer|110
      Choice of Ice Cream|80
      Brownie with Ice Cream|120
    `)
  },
  pages: [
    ['Menu cover', 'assets/menu-cover.jpg'],
    ['Tandoor and momos', 'assets/menu-tandoor.jpg'],
    ['Curries and paneer', 'assets/menu-curries.jpg'],
    ['Rice and breads', 'assets/menu-rice.jpg'],
    ['Noodles and wraps', 'assets/menu-chinese.jpg'],
    ['Pizza and snacks', 'assets/menu-cafe.jpg'],
    ['Drinks and desserts', 'assets/menu-drinks.jpg']
  ]
};
