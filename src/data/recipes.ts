// Auto-extracted and curated from https://kanthirecipes.blogspot.com/
export type FoodGroupId =
  | "tiffin-breakfast"
  | "sidedishes-gravies"
  | "rice-dishes"
  | "pachadi-raitas"
  | "chutneys-thovayals"
  | "podis-pickles"
  | "snacks-savories"
  | "sweets-desserts"
  | "remedies-wellness"
  | "household-hints";

export interface FoodGroupMeta {
  id: FoodGroupId;
  label: string;
  shortLabel: string;
  description: string;
  tamilSubtitle: string;
}

export interface Recipe {
  id: string;
  title: string;
  foodGroup: FoodGroupId;
  tags: string[];
  contributor: string;
  published: string;
  sourceUrl: string;
  images?: string[];
  ingredients: string[];
  steps: string[];
  notes: string[];
}

export const FOOD_GROUPS: FoodGroupMeta[] = [
  {
    id: "sidedishes-gravies",
    label: "Sidedishes & Gravies",
    shortLabel: "Gravies & Curries",
    description: "Tirunelveli sodhi, sambar, kozhambu, kootu, poriyal, avial, and comforting daily accompaniments.",
    tamilSubtitle: "Kuzhambu, Kootu & Poriyal",
  },
  {
    id: "tiffin-breakfast",
    label: "Tiffin & Breakfast",
    shortLabel: "Tiffin",
    description: "Crispy dosai, adai, soft idli, aapam, idiappam, paniyaram, and hearty morning upmas.",
    tamilSubtitle: "Dosai, Idli & Morning Tiffin",
  },
  {
    id: "rice-dishes",
    label: "Rice Dishes",
    shortLabel: "Rice",
    description: "Heirloom mixed rice varieties from Kootan Sadham and Ven Pongal to fragrant lemon and coconut rice.",
    tamilSubtitle: "Sadham & Pongal Varieties",
  },
  {
    id: "pachadi-raitas",
    label: "Pachadi & Raitas",
    shortLabel: "Pachadi",
    description: "Cooling yogurt pachadis with pineapple, okra, winter melon, ginger, mango, and crisp boondhi.",
    tamilSubtitle: "Thayir Pachadi & Sweet Pachadi",
  },
  {
    id: "chutneys-thovayals",
    label: "Chutneys, Thovayals & Gotsus",
    shortLabel: "Chutneys",
    description: "Freshly ground coconut, sesame, ginger, and ribbed gourd chutneys, travel thuvayals, and tangy gotsus.",
    tamilSubtitle: "Chutney, Thuvayal & Gotsu",
  },
  {
    id: "podis-pickles",
    label: "Podis & Pickles",
    shortLabel: "Podis & Pickles",
    description: "Sun-dried spice powders, instant kozhambu mixes, idli podis, mango thokku, and amla pickles.",
    tamilSubtitle: "Podi, Masala & Oorugai",
  },
  {
    id: "snacks-savories",
    label: "Snacks & Savories",
    shortLabel: "Snacks",
    description: "Evening tiffin crispies including ulundu vadai, mullu murukku, sundal varieties, cutlets, and patra.",
    tamilSubtitle: "Vadai, Murukku & Sundal",
  },
  {
    id: "sweets-desserts",
    label: "Sweets & Desserts",
    shortLabel: "Sweets",
    description: "Festive paal payasam, wheat and badam halva, 7-cup burfi, badusha, and coconut thirattupal.",
    tamilSubtitle: "Payasam, Halva & Burfi",
  },
  {
    id: "remedies-wellness",
    label: "Home Remedies & Wellness",
    shortLabel: "Remedies",
    description: "Grandma's natural baby care remedies, post-pregnancy pathiya saapadu, chukku coffee, and Kanthi's personal story.",
    tamilSubtitle: "Paatti Vaithiyam & Pathiyam",
  },
  {
    id: "household-hints",
    label: "Household & Kitchen Hints",
    shortLabel: "Kitchen Hints",
    description: "Time-tested everyday tips for chinaware care, stain removal, and effortless kitchen prep.",
    tamilSubtitle: "Everyday Kitchen Wisdom",
  },
];

export const RECIPES: Recipe[] = [
  {
    "id": "instant-poricha-kulambu",
    "title": "Instant Poricha Kulambu",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Quick & Instant"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-17",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/instant-poricha-kulambu.html",
    "ingredients": [
      "FOR KULAMBU POWDER;",
      "Red chili 12 noos",
      "Black pepper 1 cup",
      "Cumin seed 1 1/2 cup",
      "Moong dhal 3/4 cup",
      "coconut scrpings 2 cup",
      "Ghee 1 tea spoon"
    ],
    "steps": [
      "Heat the ghee and put the Blackpepper and when it stars roasting add all other spices and roast.uniformly.When it becomes cold dry grind in a mixer to the powder form.Store this in an air tight container.and deep freeze .",
      "FOR MAKING PORICHA KULAMBU:",
      "Roast 1/2 cup of green gram dhaland cook any one of Ribbed gourdor Brinjal or Drumstick.When it is cooked add salt and instant powder.",
      "Allow it to simmer for 5 minutes.Remove the gravy and season with mustard and cumin seed.Serve with rice"
    ],
    "notes": []
  },
  {
    "id": "sweet-rice-appam",
    "title": "Sweet Rice Appam",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-17",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/sweet-rice-appam.html",
    "ingredients": [
      "Raw Rice 1 cup",
      "coconut scrapings 1 cup",
      "Jaggery powder 1/2 cup",
      "Banana 2 nos",
      "cardamom powder 1 Tea spoon",
      "Baking soda a pinch",
      "Ghee For making appam"
    ],
    "steps": [
      "Soak the rice for 3 hours.Wash and grind with all ingredients to a soft batter and keep it aside for 4 hours.Heat 2 tea spoon of ghee in each part of kuzhi paniyaram pan and pour the batter in each pit .Cover with a lid and allow it to cook for 2 minutes..When the colour changes to golden colour turn it till it reaches golden brown colour.Remove and keep it a container.",
      "This can be served as Snack."
    ],
    "notes": [
      "Note: Instead of Banana 1 piece of jackfruit alo can be used for grinding"
    ]
  },
  {
    "id": "instant-vadai",
    "title": "Instant Vadai",
    "foodGroup": "tiffin-breakfast",
    "tags": [
      "Quick & Instant"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-17",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/instant-vadai.html",
    "ingredients": [
      "Rice flour 1/4 cup",
      "Maida 1/4 cup",
      "Sooji or Rava 1/4 cup",
      "Finely chopped Onion 1/4 cup",
      "Finely chopped green chili 2 Tea soppn",
      "Finely chopped ginger 1 Tea spoon",
      "Red chili powder 1 Tea spoon",
      "Chopped coriander leaves 5 Tea spoon",
      "Peanut 4 Table spoon",
      "Sesame seeds 1 1/2 Tea spoon",
      "Cumin seeds 1 Tea spoon",
      "Asafoetida 1/2 Tea spoon",
      "Heated ghee 2 Table spoon",
      "Baking soda a pinch",
      "Salt To Taste",
      "Oil for frying"
    ],
    "steps": [
      "Mix all the ingredients with a little water to make it a dough..Keep it aside for 30 minutes.Heat the oilin afrying pan.Take the dough to make a small lemon size balls.and press it in the palmto 1/2 \" yhickeness to bring it to round vada shape..Then fry the vadas in the oil to it becomes golden colour.Remove and serve hot with coconut chutney or tomato chutney,"
    ],
    "notes": []
  },
  {
    "id": "whole-channa-sundal",
    "title": "Whole Channa Sundal",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-13",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/whole-channa-sundal.html",
    "ingredients": [
      "Whole chana or Kabuli chana 1 cup",
      "Red chili 2 nos",
      "Coconut scrapings 2 Teable spoon",
      "Mustard 1/2 Teaspoon",
      "Urad dhal 1 1/2 Tea spoon",
      "Asafoetida 1/2 Teaspoon",
      "Oil 1 Tablespoon",
      "Curryleaves 7 nos",
      "Salt to taste"
    ],
    "steps": [
      "Wash and soak chana overnight.Pressure cook for 15 minutes with salt and 1 teaspoon of Turmeric powder.",
      "When the cooking is done drain the water and keep it aside.",
      "Keep a pan with 1 table spoon of oil on the pan and make the seasoning with mustard,urad dhal,asafoetida and red chili.Put the cooked chana with coconut scrapings and curry leaves and mix well.Remove it after 3 minutes from the stove and garnish with chopped coriander leaves,This can be served as a tea time snack"
    ],
    "notes": []
  },
  {
    "id": "sprouted-greengram-sundal",
    "title": "Sprouted Greengram Sundal",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-13",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/sprouted-greengram-sundal.html",
    "ingredients": [
      "Greengram 1 cup",
      "coconut scrapings 2 Table spoon",
      "Chopped onions 1 Table spoon",
      "Chopped green chili 1 tea spoon",
      "Amchoor powder 1/2 Tea spoon",
      "or Lemon juice 1/2 Tea spoon",
      "Garam masala powder 1/4 Teaspoon",
      "Oil 1 Table spoon",
      "Salt to taste",
      "Chopped coriander leaves 1 Table spoon"
    ],
    "steps": [
      "Was and soah greengram for 6 hours,Remove the water and cover the greengram in a tight container or tie that in a clothfor sprouting for 8 hours.Pressure cook with salt and water for about 10 minutes or for 2 whistles.Drain the water and keep aside,Heat the oil and saute the onion,green chiliwith garam masala powder.",
      "Add te cooked greengram,lemonjuice or amchoor powder and curry leaves.",
      "Mix well and serve hot"
    ],
    "notes": []
  },
  {
    "id": "dried-peas-sundal",
    "title": "Dried Peas Sundal",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-13",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/dried-peas-sundal.html",
    "ingredients": [
      "Dried Peas 1 cup",
      "water 3 cups",
      "Tamarind Powder 1/2 Tea spoon",
      "Asafoetida 1/2 Tea spoon",
      "Salt To Taste",
      "Oil 1 Table spoon",
      "Green chili 3 nos",
      "Ginger 1/2 \" Bit",
      "Coconut scrapings",
      "Raw Mango cut into small pieces- 2 Table spoon",
      "Mustard 1/2 Tea spoon",
      "Urad dhal 1 1/2 Tea spoon",
      "Curry leaves 7 nos"
    ],
    "steps": [
      "Wash and soak the Peas for 10 hours.Add water,salt,Tamarind Powdre and pressure cook for 15 minutes.or for 4 whistles.When it is cooked,drai the water and keep aside.Heat the oil and fry the mustard ,urad dhal,ginger,green chili, mango,curryleaves and Asafoetida.",
      "Now add the cooke peas and coconut scrapings and mix well.Now it is ready to serve."
    ],
    "notes": []
  },
  {
    "id": "pineapple-pachadi",
    "title": "Pineapple Pachadi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-13",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/pineapple-pachadi.html",
    "ingredients": [
      "Chopped Pineapple 1 cup",
      "Curd 1 cup",
      "Fried Red chili 1no",
      "Green chili 4 nos",
      "Mustard 1/2 Tea spoon",
      "Oil 1 Tea spoon",
      "Salt To Taste"
    ],
    "steps": [
      "Steam the chopped Pine apple and keep it aside to bring it to Room temperature.Heat the oiland season it with Mustard,red chili and chopped green chili and curry leaves.Mix this to the yogurt with salt and stir well..",
      "Now add the steamed pine apple pieces and serve with mixed rices,Puris and chapathis."
    ],
    "notes": []
  },
  {
    "id": "tomato-pachadi",
    "title": "Tomato Pachadi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-11",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/tomato-pachadi.html",
    "ingredients": [
      "Yogurt 1 cup",
      "Tomato 1 Big size",
      "Onion 1 small",
      "Green chili 1 Big",
      "Salt To Taste",
      "Mustard seed 1/2 Tea sppon",
      "Urad dhal 1 Tea spoon",
      "Oil For seasoning",
      "Chopped coriander leaves 2 Tea spoon"
    ],
    "steps": [
      "Cut the onion Tomato,green chili to fine strips.Add tis mixture to the yougurt with salt and fried sesoning.Garnish with chopped coriander leaves.",
      "This will go wellany pulao.Briyani.Roti and Naan"
    ],
    "notes": []
  },
  {
    "id": "brinjal-pachadi-eggplantpachadi",
    "title": "Brinjal Pachadi (Eggplantpachadi)",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-11",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/brinja-pachadi-eggplantpachadi.html",
    "ingredients": [
      "Yogurt 1 1/2 cup",
      "Egg plant 1 medium",
      "salt To taste",
      "Fried Red chili 5 nos",
      "Mustard seed 1/2 Tea spoon",
      "Urad dhal 1 Tea spoon",
      "Curry Leaves 8nos",
      "Asafoetida 1/4 Tea spoon",
      "Oil for seasoning"
    ],
    "steps": [
      "Smear 1 tea spoon of oil all over the Brinjal and toast it on the flame till skin can be peeled off..Now smash it well with salt and the fried chiliand add this churned yougurt.",
      "Add the fried seasoning ti the pachadi and mix well and serve."
    ],
    "notes": []
  },
  {
    "id": "kara-boondhi-pachadi",
    "title": "Kara Boondhi Pachadi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-11",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/kara-boondhi-pachadi.html",
    "ingredients": [
      "Kara Boondhi 1/2 cup",
      "Yogurt 1 cup",
      "Salt To taste",
      "Red chile Powder 1/2 Tea spoon",
      "cumin seeds 1/4 Tea spoon",
      "Mustard 1/4 Tea spoon",
      "Red chili 1 nos",
      "Curry leaves 6 nos",
      "Sugar a pinch",
      "Oil For seasoning"
    ],
    "steps": [
      "Churn the yogurt without adding water.Add salt,chili powder,sugar and fried seasoning to it and mix well.Just before serving add Kara boondhi so that Boondhi is crunchy tastewill enhance the origionality.",
      "This will go well with any rice and pulao"
    ],
    "notes": []
  },
  {
    "id": "mango-pachadi",
    "title": "Mango Pachadi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-11",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/mango-pachadi.html",
    "ingredients": [
      "Mango 1 Medium size",
      "Chili 3 nos",
      "Cumin seed 1/2 Tea spoon",
      "Coconut scrapings 1 Table spoon",
      "Jaggery 4 Table spoon",
      "Salt To Taste",
      "Turmeric Powder 1/2 Tea spoon",
      "Mustard 1/2 Tea spoon",
      "Urad dhal 1 Tea spoon",
      "oil For seasoning",
      "Curry Leaves 8 Nos"
    ],
    "steps": [
      "Peel off the skinand cut themangoninto thin slices.Grind chilli,cumin seeds and coconut scrapings and add this mixture to the cut mango,salt,turmeric powder and jaggery..Wash the mixier grinder with 1/2 cup of water and add this to the mango and pressure cook for 3 whistles.Add the fried seasoning with curry leaves to the cooked mango pachadi,This will go well with Roties.Puries and sambar rice."
    ],
    "notes": []
  },
  {
    "id": "okra-pachadi",
    "title": "Okra Pachadi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/okra-pachadi.html",
    "ingredients": [
      "Okra 200 gms",
      "Yogurt 1 1/2 cup",
      "Salt To Taste",
      "Green chili 3 nos",
      "Curry leaves 8 nos",
      "Mustard seed 1/2 Tea spoon",
      "Oil 1 Tea spoon"
    ],
    "steps": [
      "Cut the okras to thin round slices and deep fry them to golden colour.",
      "Add finely chopped chili,salt and fried okras to the yogurt and mix thoroughly, Add seasoning and serve with vatha kulambu rice."
    ],
    "notes": []
  },
  {
    "id": "winter-melon-pachadi-white-pumpkin-pachadi",
    "title": "(Winter Melon Pachadi) White Pumpkin Pachadi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/winter-melon-pachadi-white-pumpkin.html",
    "ingredients": [
      "White pumpkin 1/4 kg",
      "Yogurt 1 1/2 cup",
      "Green chili 2 nos",
      "Ginger 1/2 \" piece",
      "Coconut scrapings 1 Table spoon",
      "Mustard seeds 1/2 Tea spoon",
      "Oil 1 Tea spoon",
      "Curry leaves 6 nos",
      "Salt To Taste"
    ],
    "steps": [
      "Peel the skin and cut the pumpkin n by removing the seed to 1/4\" cubes.",
      "Pressur cook for 2 whistles without adding water to the vegetables.Grind chili.coconut and ginger coarsely and add the mixture to the yogurt.Add cooked pumpkin,salt and seasoning and mix well.Serve with any variety rice,Puri and chapathi"
    ],
    "notes": []
  },
  {
    "id": "ginger-pachadi",
    "title": "Ginger Pachadi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/ginger-pachadi.html",
    "ingredients": [
      "Ginger ( cut into small pieces) 50 gm",
      "Red or Green chili 3 nos",
      "Coconut scrapings 1 1/2 Table spoon",
      "Tamarind 1 small lemon sized ball",
      "Salt To Taste",
      "Jaggery 1 Tea spoon",
      "Oil 1 Table spoon -approx",
      "Mustard 1/2 Tea spoon",
      "Urad dhal 1 Tea spoon",
      "Curry Leaves 6 nos",
      "Asafoetida 1/4 Tea spoon"
    ],
    "steps": [
      "Heat half of oil and season with mustard and urad dhal with asafoetida and curry leaves and Keep aside.",
      "In the same pan roast the chili,coconut scraping and ginger and remove.",
      "Grind with tamarind ,jaggery and salt coarsely.Wash the mixer with 1/2 cup of water and add to the chutney and allow it to boil for 5 minutes.",
      "Remove and add the seasonings.",
      "Serve with Idli,Dosa or yogurt rice."
    ],
    "notes": []
  },
  {
    "id": "cucumber-pachadi",
    "title": "Cucumber Pachadi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/cucumber-pachadi.html",
    "ingredients": [
      "shredded or scraped Cucumber 1 cup",
      "Ginger 1/2\" bit",
      "Green Chili 1",
      "Coconut Scraping 1 Table spoon",
      "Salt To Taste",
      "Sugar 1/4 Tea spoon",
      "Oil 1Tea spoon",
      "Coriander chopped 2 Tea spoon",
      "Mustard 1/2 Tea spoon",
      "Curry Leaves 5 nos"
    ],
    "steps": [
      "Grind green chili,ginger and coconut coarsely and mix this well with salt and sugar.",
      "Stir well with cucumber and onion..",
      "Heat oil and fry the mustard and currynleaves.Add this with chopped corianer leaves .Serve with Tomato rice,Biryani,puris and chapatis."
    ],
    "notes": []
  },
  {
    "id": "carrot-pachadi",
    "title": "Carrot Pachadi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/carrot-pachadi.html",
    "ingredients": [
      "Plain Yogurt 1 cup",
      "coconut scrapings 1Tea spoon",
      "Green chili 1",
      "Ginger 1/2\" piece",
      "Chopped Onion 1 Table spoon",
      "Carrot Scrapings 2 Table spoon",
      "Salt To Taste",
      "Chopped Coriander Leaves 2 Tea spoon",
      "Sugar a pinch"
    ],
    "steps": [
      "Grind chili,ginger and coconut scrapings ,coarse and add to the curd and mix well.",
      "Add chopped onion,,carrot scrapings,salt and sugar.Season with 1/2 Tea spoon of Mustard seeds with 1/2 spoon of oil.",
      "Garnish with chopped coriander leaves."
    ],
    "notes": []
  },
  {
    "id": "high-protein-pulav",
    "title": "High Protein Pulav",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2017-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2017/01/high-protein-pulav.html",
    "ingredients": [
      "Sprouted Greengram 1/2 cup",
      "Basmati Rice 1 cup",
      "Ginger garlic paste 1 Teaspoon",
      "Split Green chili 4 nos",
      "Coconut milk 1 cup+1/2 cup water",
      "Bayleaf 2 pieces",
      "Cinnamon a bit",
      "Cardamom 3 nos",
      "Cloves 3 nos",
      "Onion- length wise cut 4 Table spoon",
      "Mint leaf 10 nos",
      "Oil 1/4 cup",
      "Salt To Taste"
    ],
    "steps": [
      "Wash and soak greengram for 10 hours.Remove water and tie that loosein a wet cloth.Next dayyou will get sprouted gram.Cook this greengram with 1/2 cupof water and ittle salt in a pressure cooker for 2 whistle and keep aside.",
      "Now wash and soak Basmatirice for 30 minutes.",
      "Drain the water and keep aside.Keep the pan on the stove add the given oil and add spices one by one.After 2 minutes of fryingthe spices,add gingergarlic paste,split chili,sliced onionand saute for 5 minutes.Add the coconut milk,water and salt to taste.When it starts boiling add the Basmatiriceand pressur cook for 2 whistles and keep the temperture low for 3 minutes and switch of the stove.After 15 minutes open the cooker,add the cooked sprouts and chopped corianderleaves and mix well.",
      "Now high protein Pulav is readyto serve this with carrot and coocumber Raita"
    ],
    "notes": []
  },
  {
    "id": "kale-leaf-patra",
    "title": "Kale Leaf Patra",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-12-24",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/12/kale-leaf-patra.html",
    "ingredients": [
      "Big Kale leaf 20 nos",
      "( Cleaned,washed dried in a",
      "paper towel)",
      "Toor dhal 1/2 cup",
      "Channa dhal 1/2 cup",
      "Green chili 6 nos",
      "Ginger a bit",
      "Rice Flour 1 Table spoon",
      "Asafoetida 1/4 Teaspoon",
      "Salt To taste"
    ],
    "steps": [
      "Soak both dals for 2 hours.",
      "Was and drain the water.",
      "Grind to a paste with salt,chili,ginger and Asafoetida.",
      "Remove and add rice flour.",
      "Mix well and spreadit on one side of kale leaf.Like this spread the whole paste on all the leaves.Keep one kale leaf over Now slowly roll the kale leaf to aspring roll.Prick with atooth prick other.Like this make three leaves one over the other.Prick with a tooth pick so that patra roll wonbecome loose.Steam all the rollsfor 15 minutes.Remove and keep aside.",
      "Cut the patra rolls into 2\" pieces..Keep a shallow pan and heat it.",
      "Arrange the patras 4 pieces at a time.",
      "Spread olive oil so that it will be fried uniformly.Turn all the sides to get a unique look.",
      "Remove and serve with sweet or spicy sauce."
    ],
    "notes": []
  },
  {
    "id": "beatroot-potato-cutlet",
    "title": "Beatroot &potato Cutlet",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-12-24",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/12/beatroot-cutlet.html",
    "ingredients": [
      "Potato 1/4 kg",
      "Beetroot -Grated 1no",
      "Ginger A bit",
      "Garlic 4 pods",
      "Coriander powder 1 Teaspoon",
      "Chillipowder 1 Teaspoon",
      "Garam Masala Powder 1/2 Teaspoon",
      "Salt To taste",
      "Chopped Coriander leaf 3 Table spoon",
      "Sooji(Rava) For dusting the cutlet",
      "Oil For frying",
      "Bread slices 2 nos"
    ],
    "steps": [
      "Cook the potatoes soft and peel.",
      "Keep aside.Grind the Beetroot with ginger and garlic without water.Masn the potatoes and add the Beetroot mixture with two Bread slices,salt,coriander and Garam Masala powder,Chilli powder and chopped coriander leaf and knead to a ball.Divide to lemon sized balls.Heat the oil in apan.Dust the balls liberally with Rava and prees it to desired shape.Deep fry themby adding4 to 5 pieces at atime ,to golden colour.Remove and serve with spicy Mint chutney or Tomato Ketchup"
    ],
    "notes": []
  },
  {
    "id": "urad-chutney",
    "title": "Urad Chutney",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-16",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/urad-chutney.html",
    "ingredients": [
      "Small onion 1/2 cup",
      "Urad dal 1/4 cup",
      "Red chili 8 nos",
      "Tomato 2 nos",
      "Tamarind Bit",
      "Salt To Taste",
      "Oil (For Saute) 2 Table spoon",
      "Oil( For seasoning) 2 Tea spoon",
      "Mustard seed 1 Tea spoon",
      "Curry leaves 10 ns"
    ],
    "steps": [
      "Heat the oil for seasoning The add Mustard to splutter.",
      "Add 1 teaspoon of urad dal and roast it by adding Asafoedita and keep aside.Again keep te pan ,add 2 Table spoon of oil,add urad dal and start stirring by adding Red chili.When the urad dal becomes golden colour add onion till it becomes transparent. dd salt and cut Tomatoes with a bit of Tamarind and stir for 5 minutes. llow it to cool .Then grind it to a paste and Transfer it to seasonings."
    ],
    "notes": []
  },
  {
    "id": "onion-kotsu",
    "title": "Onion Kotsu",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-16",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/onion-kotsu.html",
    "ingredients": [
      "Onion 3 nos",
      "Tomato 3 Nos",
      "Chili Powder 1 1/2 Teaspoon",
      "Garlic 6 Nos",
      "Curry Leaves 6nos",
      "Poppy seeds 1 Table spoon",
      "Cashewnut 8 nos",
      "Oil 3 Tablespoon",
      "Sombu 1 Teaspoon",
      "Cuminseed 1 Teaspoon"
    ],
    "steps": [
      "Heat the oil and add sombu and cumin seed and season it..Add cut onions and garlic with little salt and saute this.Meantime make a paste of chili powder with water and keep aside.",
      "Add cut Tomato and mix well by adding the prepared chili paste with salt to taste.",
      "Now grind coconut , poppy seed and cashew nut together and extract the juice, Add to the mixture in the pan and allow it to simmer for 5 minutes.",
      "Add curry leaves and remove.",
      "It is ready for serving.",
      "This is good for Idli and Dosai."
    ],
    "notes": []
  },
  {
    "id": "moong-dhal-idiappam",
    "title": "Moong Dhal Idiappam",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-16",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/moong-dhal-idiappam.html",
    "ingredients": [
      "Idiappam 4",
      "Moong dhal 3/4 cup",
      "Red chili 5 nos",
      "Green chili-splitted 2 nos",
      "Mustard 1 Teaspoon",
      "Channa dal 3 Teaspoon",
      "Asafoedita 1/2 Teaspoon",
      "Oil 2 Tablespoon",
      "Salt To Taste",
      "Curryleaves 10 Nos",
      "Turmeric Powder 1/2 Teaspoon",
      "Coconut Scrapings 4 Table spoon(optional)"
    ],
    "steps": [
      "Loosen the Idiappam.Heat the oil and add Mustard,Chana dal,Red chili,green chili and Asafoedita,When the seasoning turns golden colour add the Turmeric powder,curry leaves and salt.",
      "Add the loosened Idiappam to the pan and slowly urn it and mix well.Drain the water from the cooked Idiappam .",
      "Remove and serve.Adding 1 teaspoon of lemon juice and coconut scrapinggs is optional."
    ],
    "notes": []
  },
  {
    "id": "blackgram-and-rajma-curry",
    "title": "Blackgram and Rajma Curry",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-15",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/blackgram-and-rajma-curry.html",
    "ingredients": [
      "Blackgram(full) 1 cup",
      "Rajma 2 Tablespoon",
      "Tomato Puree 1 cup",
      "Fully chopped Onion 1 cup",
      "Chopped Coriander leaves 2 Tablespoon",
      "Fully chopped Garlic 2 Tablespoon",
      "Chopped Ginger 1/2 Teaspoon",
      "Salt To Taste",
      "Turmeric Powder 1 Teaspoon",
      "Chilli powder 2 Teaspoon",
      "Coriander Powder 2 Teaspoon",
      "Jaggery -powdered 1/2 Teaspoon",
      "Oil 2 Tablespoon",
      "Cuminseed 1 Teaspoon",
      "Slit Green chili 3 nos",
      "Fresh cream 3 Tablespoon",
      "Butter 1 Tablespoon"
    ],
    "steps": [
      "Wash and soak both dhals for 6-8 hours.Pressure cook with 1/2 Teaspoon salt for 5 whistles.Noe keep a pan on the stove and heat the oil.",
      "Now add cumin seed,green chili,garlic,ginger, onion and saute for 10 minutes.Now remove the dhals and mash it coarsely with a spoon and add to the pan in the stove.",
      "Add 3 cups of water and allow it to simmer, Add tomato puree,salt to taste,Turmeric powder,Dhania powder,Chilli powder,jaggery.",
      "Keep it on the stove till the curry become like idli batter consistency.",
      "Remove from the stove and add chopped coriander leaves.Adding Butter and Fresh cream is optional during serving.",
      "This can be taken along with Chapppathis, Naan and with Dosai"
    ],
    "notes": []
  },
  {
    "id": "achu-murukku",
    "title": "Achu Murukku",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-14",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/achu-murukku.html",
    "ingredients": [
      "Maida flour 1 cup",
      "Sugar 1/2 cup",
      "Seasame seeds 1 1/2 Teaspoon",
      "Coconut Milk 2 cups",
      "oil for frying"
    ],
    "steps": [
      "Mix all the ingredients by adding coconut milk to a batter consistency.Keep oil and heat it by dipping the Achu in the hot oil.When the oil reaches the frying temperature,Dip the Achu in the mixed Batter to 3/4 th depth of the Achu, tranfer it to the hot oil.When the Murukku come out of the achu turn it and remove when it is golden colour.When it becomes cold the Murukku will be crispy and ready to use.This can be stored in an airtight contained ans can be stored for 2-3 weeks"
    ],
    "notes": []
  },
  {
    "id": "coconut-and-cashew-nut-burfi",
    "title": "Coconut and Cashew Nut Burfi",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-14",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/coconut-and-cashew-nut-burfi.html",
    "ingredients": [
      "Fine coconut scrapings 1cup",
      "Cashewnut(powdered) 1/2 cup",
      "Sugar 1cup",
      "Rose Essence 1/2 Teaspoon or",
      "Cardamom powder 1 Teaspoon"
    ],
    "steps": [
      "Mix all the ingredients by adding 2 Table spoon of water.Now keep them in a pan and heat them by stirring constantly.",
      "When the mixture becomes nonstick to the pan,Remove and transfer it to a greased plate with Ghee and flatten it uniformly.",
      "After 5 minutes cut them to a square or diamond shape pieces.",
      "Now it is ready to serve."
    ],
    "notes": []
  },
  {
    "id": "kara-thukkada",
    "title": "Kara Thukkada",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-13",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/kara-thukkada.html",
    "ingredients": [
      "Maida 8 Tble spoon",
      "Rice 4 Table spoon",
      "Channadhal powder 2 Table spoon",
      "Ajwain 1 Tea spoon",
      "Chillipowder 2 Tea spoon",
      "Salt To taste",
      "Oil For frying",
      "Cooking soda 1/4 Tea spoon",
      "Ghee or Butter 25gm or 3 Table spoon"
    ],
    "steps": [
      "Mix well all ingredientsexcept oil.Now sprinkle waterlittle by little and mix well thoroughly to get Poori like consistency.Now make the dogh into 4 equal parts.Make each one like a ball.Now roll each ball to a chappathi 1/8\" thick.Cut them into a diamond shape pieces.Keep them aside for 15 minutes..",
      "Heat the oil.",
      "When it is moderately hot ,drop the diamond shaped Thukkadas and fry them to a golden colour.",
      "When it is fried well,they will become light weight.",
      "Remove them from the oil and spread them over a papertowel to absorb excess oil.Keep them in an airtight container.",
      "This can be stored for a month."
    ],
    "notes": []
  },
  {
    "id": "badusha",
    "title": "Badusha",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/badusha.html",
    "ingredients": [
      "Maidaflour 1cup+ 1teaspoon sugar",
      "Ghee 7teaspoon",
      "Sugar 1cup",
      "Cookingsoda 1/4 Teaspoon",
      "oil Forfrying"
    ],
    "steps": [
      "OMix all the ingredients except sugar and oil.by adding 3-4 Tablespoon of water to make like apoori doughconsisitency.",
      "Keep it aside for 10 minutes.",
      "NOW make a syrup with sugar by adding 3/4 cup of water.",
      "When the syrup gets to thr Double thread consistency remove it from the stove.",
      "Then make the dough to alemon size balls.",
      "Then slowly make a depression in the center so that balls will get 1/2 \"",
      "thicklike vadai.Heat the oil to a moderate temperature and fry the Badushas by turning both sides to a light gold colour.Remove and put them one by one in sugar syrup and allow it to be immersed for 5 minutes.",
      "Remove and arrange neatly in aplate to get the sugar syrup spreaduniformly.Garnish with some cardomom powder and Badam scrappings at the top, It is ready for serving"
    ],
    "notes": []
  },
  {
    "id": "dahivadai-thayirvadai",
    "title": "Dahivadai (Thayirvadai)",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/dahivadaithayirvadai.html",
    "ingredients": [
      "VADAI required quantity",
      "green chili 1no",
      "Coconut Scrapes 3Teaspoon",
      "Ginger 1/2\"Bit"
    ],
    "steps": [
      "Prepare Vadais and transfer them one by one to a pan having YOGURT DRINK and remove and arrange in a shallow BOWL.Grind greenchili,coconutscrapes and ginger and mix this with 3 cups of yougurt( curd)and add little salt and a pinch of sugar.",
      "Pour the mixture into the vadai in the bowl and sprinkle coriander leaves.",
      "Season with mustard and little Asafoedita and transfer this to Dahivada.",
      "Garnish with carrot sacrapings or 3 tablespoon of karaboondi,Now it is ready to serve"
    ],
    "notes": []
  },
  {
    "id": "sambar-vadai",
    "title": "Sambar Vadai",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/sambar-vadai.html",
    "ingredients": [],
    "steps": [
      "Prepare required no of vadais.as per procedure listed elsewhere.",
      "This can be added to the Boiling Sambar and allow it to be soaked for 15 minutes.",
      "Now Sambar vadai is ready to serve"
    ],
    "notes": []
  },
  {
    "id": "ulundu-vadai-urid-dhal-vadai",
    "title": "ULUNDU VADAI (Urid dhal vadai)",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/ulundu-vadaiurid-dhal-vadai.html",
    "ingredients": [
      "Urid dhal 1cup",
      "Ginger 1/2\" Bit",
      "Green chili 1",
      "Pepper 1/2 Teaspoon",
      "Cuminseed 1/2 Teaspoon",
      "Salt To taste",
      "Rice flour 1 Tablespoon",
      "Asafoedita 1/4 Teaspoon",
      "Curry leaves 10 nos",
      "Refined oil 3 cups",
      "chopped corianderleaves 1Tablespoon"
    ],
    "steps": [
      "Wash and soak Dhal for 2 hours.Without adding more water Grind it to a soft dough for about 20 minutes .Add chili,ginger Asafoedita, and grind it for 3 minutes.",
      "Now add salt,pepper, cuminseeds, curryleaves and coriander leaves and rice flour and mix well.",
      "If dough is not very loose, you need not add water.",
      "Heat the oil in deep frying pan,When it is hot make the dough to small orange size ball.",
      "Take a plastic sheet of your hand size and put the dough and flatten it to 1\" thick, press a hole in the center,transfer the vadi to the oil.slowly.",
      "Like this put 4-5 vadais in oil at a time.and fry them to golden yellow colour.by turning them slowly both the sides.",
      "Remove when it is doneand spread them to a plate layered with a paper towelto absorb excess oil from the vadai.",
      "You can serve vadai with coconut chutneyor coriander chutney or tomato ketchup."
    ],
    "notes": []
  },
  {
    "id": "picnic-thuvaiyal",
    "title": "Picnic Thuvaiyal",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-11-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/11/picnic-thuvaiyal.html",
    "ingredients": [
      "Grated Coconut; 4 cups",
      "Green chilli 12-15 nos",
      "Tamarind Amla size Balll",
      "Salt To taste",
      "Urid Dhal 2 Table spoon",
      "Channa Dhal 2Table spoon",
      "Mustard 2 Teaspoon",
      "Curryleaves 15 leaves",
      "Oil 1 1/2 Tablespoon",
      "Asafoedita 1 Teaspoon",
      "ginger 1/2 \" piece",
      "coriander leaves optional"
    ],
    "steps": [
      "Heat 11/2 Tablespoon oil and season mustard,channadhal,uriddha land Asafoedita.",
      "When the mustard splutters and the dhals change to golden colour,add curry leaves.Transfer them to a cup..Now again keep the same pan on the stove and saute the chilli and ginger for 3 minutes.",
      "Remove and add the coconut scrappings to the pan and saute that for 5 minutes at low heat.Now add chilli,Tmarind ginger",
      "and salt with 3 table spoon of water.",
      "After 3 minutes of grinding add the sauted coconut scrapings with 4 tablespoon of waterand grind coarsely.Then add all fried seasonings and allow the mixie to run for 3 minutes.",
      "Now remove the mixture from the grinder and is ready to use with iddli,Dosa and uthappam.Eve you can mix with hot rice and a teaspoon of oil and eat along with fried pappads.or fried rice vadams."
    ],
    "notes": []
  },
  {
    "id": "lemon-rice",
    "title": "Lemon Rice",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2016-06-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2016/06/lemon-rice.html",
    "ingredients": [
      "Rice 4cups",
      "Water 3cups",
      "Peanut 1/4 cup",
      "Channadhal 1/4 cup",
      "Uriddhal 3Tablespoon",
      "Mustard 2Tablespoon",
      "Redchilli(split) 10 nos",
      "Greenchilli(spilit) 4nos",
      "Ginger 2\"bit(finely chopped)",
      "Asafoedita 1 1/2 teaspoon",
      "Curryleaf 20 nos-chopped",
      "Gingeley oil or cookingoil 6tablespoon",
      "Turmeric powder 3teaspoon",
      "Lemonjuice 3/4 cup",
      "Salt to taste",
      "Sugar 1/2 teaspoon",
      "Taste Enhancing Powder:",
      "Dry roast 10 nos Redchilli ,2tablespoon coriander seed,",
      "1tablespoon Uriddhal,1/2 teaspoon fenugreek.Dry grind coarsely and Keep it aside"
    ],
    "steps": [
      "Cook the rice in the given amount of water.Keep it in a tray and spread well.Heat the oil in a pan and do the seasoning with Mustard,Redchiili,Channadhal,Uriddhal,asafoedita,ginger,greenchilli Curryleaf and switchoff the stove.Now add turmericpowder,salt, Lemonjuice and sugar and mix well.Transfer the seasoning to the spreaded rice and add the taste enhancingpowder.Mix uniformlywell without smashing the rice.Garnish with chopped corianderleaf and serve withfried Vathal,Vadam and pappad."
    ],
    "notes": []
  },
  {
    "id": "bath-powder-for-all",
    "title": "Bath Powder for all",
    "foodGroup": "remedies-wellness",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2014-08-27",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2014/08/bath-powder-for-all.html",
    "ingredients": [
      "Whole Greengram: 1kg",
      "Fenugreek 3tablespoon",
      "Kasthuriturmeric: 200gm",
      "Edward Rose: 50nos",
      "(Rose used for making garland)"
    ],
    "steps": [
      "Dry all ingredients in the sunlight and drygrind to fine powder.",
      "Store in a tight container.",
      "This is good for skin lusture,antiseptic.",
      "Hence can be used for Children.",
      "Elders also can use this."
    ],
    "notes": []
  },
  {
    "id": "7-cup-burfi-by-rama-soundararajan",
    "title": "7 Cup Burfi",
    "foodGroup": "sweets-desserts",
    "tags": [
      "Family Contribution"
    ],
    "contributor": "Family Member",
    "published": "2014-02-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2014/02/7-cup-burfi-by-rama-soundararajan.html",
    "ingredients": [
      "1 and half cup-badam (powder it in the mixie. Do not soak or do not peel.)",
      "half cup -gramdal flour(kadalai mavu)",
      "1 cup ghee",
      "1cup milk",
      "3 cups sugar (if you want you can add half cup more sugar)"
    ],
    "steps": [
      "In a thick bottom vessel add ghee and slightly fry the gram flour and cool it.",
      "Then add all the other ingredients and mix well.",
      "Heat it and stir continuously till it becomes thick consistency like mysore pak consistency.",
      "Remove and spread on a greased tray.",
      "Cool and cut into small pieces."
    ],
    "notes": []
  },
  {
    "id": "instant-poricha-kozhambu-powder",
    "title": "Instant poricha kozhambu powder",
    "foodGroup": "podis-pickles",
    "tags": [
      "Quick & Instant",
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2013-12-29",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/12/instant-poricha-kozhambu-powder.html",
    "ingredients": [
      "Red chilly - 21 nos",
      "Black pepper - 3/4 cups",
      "Cumin seeds - 1 cup",
      "Moong dhal - 3/4 cup",
      "Coconut scraping - 2 cups",
      "Ghee - 1 teaspoon"
    ],
    "steps": [
      "Heat the ghee and add the black pepper",
      "When it gets roasted add all other spices and roast uniformly",
      "When it cools, dry grind the ingredients in a mixer to a powder form",
      "Store it in an airtight container and deep freeze it"
    ],
    "notes": []
  },
  {
    "id": "pakora-kurma-fat-or-non-fat-version",
    "title": "Pakora Kurma - Fat or non-fat version",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2013-12-29",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/12/pakora-kurma-fat-or-non-fat-version.html",
    "ingredients": [
      "for Pakora:",
      "Channa dhal powder - 3/4 cups",
      "Rice flour - 1/2 cup",
      "Asafoetida - 1/2 tea spoon",
      "Salt to taste",
      "Chilly powder - 1 teaspoon",
      "Chopped coriander leaves - 3 tablespoons",
      "Grated ginger - 1 teaspoon",
      "Ghee - 1 tablespoon",
      "Oil for frying (Option to steam for non-fat recipe)",
      "for Kurma:",
      "Cashewnut - 2 tablespoons",
      "Coconut scrapings - 3 tablespoons",
      "Fried gram (pottu kadalai) -2 tablespoon",
      "Green chilly - 4 nos",
      "Ginger and garlic paste - 1 tablespoon",
      "Cloves - 6 nos",
      "Cardamom - 4 nos",
      "Bay leaf - 3 nos",
      "Cinnamon - 1 inch bit",
      "Chopped onion - 1 cup",
      "Chopped tomato - 1 cup"
    ],
    "steps": [
      "for Pakoras:",
      "Mix channa dhal powder, rice flour, grated ginger, salt, asafoetida, coriander leaves, ghee, chiily powder well.",
      "Now sprinkle 4 tablespoons of water and mix well and make small pakoras",
      "Heat the oil to a moderate frying temperature",
      "Fry the pakoras till golden color and keep aside on a paper",
      "To avoid oil, steam the pakoras like idly for 15 minutes without the pressure cooker weight.",
      "for Kurma",
      "Grind the chilly, cashewnut, coconut scrapings and pottu kadalai to a fine paste",
      "Heat 2 tablespoons of oil and add the spices, ginger garlic paste and stir for 5 minutes",
      "Now add the chopped onions and stir for 5 minutes till the onion becomes transparent",
      "Add the tomatoes chopped and allow it to cook for 5 more minutes",
      "Add the ground paste, salt and half tea spoon turmeric powder with 4 cups of water.",
      "When this starts simmering drop the pakoras in the boiling gravy.",
      "Keep it on the fire for 5 minutes.",
      "Remove and serve with hot biryani, tomato rice or chappathi or dosai"
    ],
    "notes": []
  },
  {
    "id": "vegetable-kozhakattai",
    "title": "Vegetable Kozhakattai",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2013-09-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/09/vegetable-kozhakattai.html",
    "ingredients": [
      "Chopped Carrots - 3 Tablespoons",
      "Chopped Cabbage - 2 Tablespoons",
      "Chopped Beans - 2 Tablespoons",
      "Green Peas - 1 Tablespoon",
      "Peeled and chopped potato - 2 Tablespoons",
      "Chopped green chillies - 1/2 Teaspoons",
      "Chopped onions - 2 Tablespoons",
      "Salt to taste",
      "Turmeric powder - 1/4 teaspoon",
      "Chilli powder - 1/4 teaspoon",
      "Lemon juice - 1/4 teaspoon (optional)",
      "Chopped coriander leaves - 2 Teaspoon",
      "Dhania powder - 1/4 teaspoon",
      "Mustard - 1/2 teaspoon",
      "Oil - 2 Teaspoon"
    ],
    "steps": [
      "Heat oil and season the mustard.",
      "Add chopped onions and saute for 3 minutes.",
      "Now add all the chopped vegetables with salt, turmeric powder, chilli powder, dhania powder and cook on slow fire by covering with a lid.",
      "When it is done add chopped coriander leaves.",
      "Remove from fire and keep aside.",
      "Add lime juice - optional",
      "For Kozhakattai",
      "Fine Rice Flour - 1 cup",
      "Water - 2 cups",
      "Oil - 2 teaspoon",
      "Salt - a pinch",
      "Make a thick batter with rice flour, salt and water.",
      "Heat oil and add the batter and stir well quickly to avoid lumps.",
      "Now this will become a cooking dough after 3 minutes of stirring.",
      "Remove from fire.",
      "Take a lime size dough with your oil greased hands.",
      "Press the flour on your palm and make it a round shape and fill with 2 teaspoon of vegetable mixture in the center.",
      "Now close the circle into a half circle and seal the sides.",
      "Steam the Kozhakattai in a cooker for 10 minutes without the weight on the cooker.",
      "When ready eat with coconut / coriander / tomato chutney"
    ],
    "notes": []
  },
  {
    "id": "vattal-kozhambu-or-vendiya-kozhambu-contribution-by-rama-soundararajan",
    "title": "Vattal Kozhambu or Vendiya Kozhambu",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Family Contribution",
      "Tirunelveli Classic"
    ],
    "contributor": "Family Member",
    "published": "2013-05-19",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/05/vattal-kozhambu-or-vendiya-kozhambu.html",
    "ingredients": [
      "Tamarmind - ball size",
      "Onions - 1 big cut into long pieces",
      "Oil - 2 spoons",
      "Mustard - 2 spoons",
      "Fenugreek / Vendiyam - 1 spoon",
      "Red chilly - 3 - 5 pieces",
      "Channa dhal - 1 spoon",
      "Toor dhal - 2 spoons",
      "Sambar powder",
      "Rice flour - Mix with water and no lumps (this can be used to make the sambar thicker if it is too thin)",
      "Jaggery - 1 small block",
      "Asafoetida - 1/4 spoon"
    ],
    "steps": [
      "USE LOW HEAT As ingredients will become black",
      "Soak tamarind in water and create 3 - 4 cups of water from the tamarind",
      "Heat oil and add asaefoetida, Mustard and red chillies in this order",
      "Next add Vendiyam / fenurgreek and red chilly",
      "Once this is heated, add channa dhal and toor dhal till it becomes golden brown",
      "Add your onions and fry till golden",
      "Add sambar powder and then the tamarind water.",
      "Let it boil nicely and add the rice flour mixture.",
      "Add the piece of jaggery"
    ],
    "notes": []
  },
  {
    "id": "arachi-vitta-kozhambu-contribution-by-rama-soundararajan",
    "title": "Arachi Vitta Kozhambu",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Family Contribution",
      "Tirunelveli Classic"
    ],
    "contributor": "Family Member",
    "published": "2013-05-19",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/05/arachi-vitta-kozhambu-contribution-by.html",
    "ingredients": [
      "Tamarind - a small ball size",
      "Green chilly - 2 pieces",
      "Vegetables like carrot or potato (If onion, fry it separately)",
      "boiled Toor dhal with turmeric powder - 0.5 cups",
      "Rice flour - 3 tea spoons",
      "For grinding",
      "Coriander seeds - 3 spoons",
      "Channa dhal - 2 spoons",
      "Red chilly - 5 pieces",
      "Coconut scrapings - 3 spoons",
      "Seasoning:",
      "Perungayam (asafoetida) - 1/4 spoon",
      "Mustard - 1 spoon",
      "Curry leaf - 10 leaves",
      "Bit of oil"
    ],
    "steps": [
      "For sambar",
      "Take tamarind water, add salt and long slit green chilllies",
      "Let it boil.",
      "After it boils add the vegetable and let it boil to cook well",
      "Add the boiled toor dhal along with the water and let it simmer",
      "For seasoning heat the oil and add asafoetida, mustard and curry leaves till the mustard splutters.",
      "Add this to the sambar",
      "For grinding powder",
      "Fry coriander seeds (dhania), Channa dhal and red chilly nicely until dhal becomes golden brown.",
      "Add coconut scrapings and mix well.",
      "Grind well.",
      "Add this to sambar after the seasoning and let it boil with sambar for a few minutes"
    ],
    "notes": []
  },
  {
    "id": "my-fight-with-cancer-a-recipe-for-survival",
    "title": "My fight with Cancer - a recipe for survival",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Baby & Kids"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2013-05-19",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/05/my-fight-with-cancer-recipe-for-survival.html",
    "ingredients": [],
    "steps": [],
    "notes": [
      "This is a different kind of recipe for survival based on my experiences in 2012.",
      "How",
      "I survived Cancer",
      "This postrepresents my journey with cancer from",
      "diagnosis through treatment to help others who are in the same boat with many",
      "unanswered questions. Talking to other cancer survivors helped me understand what",
      "to expect so this is my opportunity to share the treatment details.",
      "This happened during my visit to California in 2012 to spend",
      "time with my 11 month old granddaughter. At the insistence of my son,",
      "I went for a general checkup. I had an inherent fear of visiting doctors and fortunately",
      "I never had to visit a doctor except for child birth of my sons. Grandma’s",
      "recipes and herbal medicines had worked well for me so far. You can imagine my",
      "shock when the doctor told me she suspected a lump on my breast and suggested a",
      "mammogram. The doctor was amazed that I had never had a mammogram in all my",
      "years and hardly ever visited a doctor. She promptly arranged for a visit to a",
      "radiologist and recommended further blood tests.",
      "My son who was waiting at the reception figured something",
      "was wrong. But neither my husband nor I shared details since we were still in",
      "shock. With lack of detailed knowledge about cancer treatment, we assumed the",
      "worse.Back home we eventually told our kids about the doctor’s",
      "suspicion. Everyone became gloomy and Googled for details. My niece, a breast surgeon at New York",
      "hospital comforted me and said that cancer can be eliminated based on the stage",
      "of the growth. She even suggested that she could treat me in New York which",
      "gave me some mental relief while waiting on the mammogram results. The waiting period was the worst.",
      "After a couple of days, we went to radiology",
      "department for the breast scan appointment which confirmed the suspicious lump.",
      "The radiologists shared the images with my family and referred me to a surgeon",
      "for needle Biopsy. Since my husband underwent bypass surgery a year ago, I was",
      "worried about how he would endure this. To my surprise, he was very calm and",
      "provided strong encouragement throughout the treatment.",
      "Next I was referred to the chief surgeon and was waiting",
      "for an appointment. We were initially planning to return to India to celebrate our",
      "grand-daughter’s first birthday. So still hoping for a false diagnosis we were",
      "following up every day to get an earlier appointment with the chief surgeon.",
      "Finally we met the chief Surgeon a very pleasant and confident woman. She",
      "slowly unfolded what may be in store and explained the treatment protocol very",
      "patiently for about an hour. I was speechless and as she was explaining the procedures.",
      "My mind was burdened with so many doubts.",
      "On March 1 2012, the doctor performed the ultrasound",
      "guided needle Biopsy and found my growth was stage 2. She gave us two options, mastectomy",
      "or lumpectomy. She clarified that in case of the former I need not have chemotherapy",
      "and in the second option both chemotherapy and radiation therapy would be",
      "required.",
      "For",
      "mastectomy I had to lose one breast and go for plastic surgery. For me, as a",
      "woman, removing a breast was a difficult choice but the advantage of mastectomy",
      "was the minimal possibility of recurrence. The choice haunted me at night and I",
      "chose lumpectomy with courage to encounter chemotherapy. The decision was",
      "conveyed to the doctor and we postponed our trip to India. My family back home",
      "was in shock and it was tough to console them over phone.",
      "On 23rd April after due preparation, I",
      "was ushered into the operation theater around 10 A.M. The doctor greeted me",
      "with her smile and put me at ease. The surgery was completed by her along with another",
      "doctor from pathology.",
      "The whole surgery took 3-4 hours and I was back in",
      "the post-operative room by 2 P.M. When I woke up, my folks were waiting to take",
      "me home. The doctor prescribed pain killers and told me not to carry any heavy",
      "weights on the operated left side. My granddaughter realized that she could not",
      "come near me and I could not carry her. More than the procedural pain, the",
      "emotional aspects were difficult. I was positive and proceeded through my",
      "routine.",
      "On my follow up appointment, the doctor explained that",
      "she had to perform an additional surgery called excision lumpectomy around",
      "the already removed lump to remove remaining cancerous cells and two sentinel",
      "nodes. For this I went to a radiologist who inserted a wire around the lump and",
      "put two ends of wire outside the skin. This would enable the surgeon to remove",
      "the lump affected without leaving any residual cancerous cells in the body. After",
      "the procedure samples were sent to pathologist for analysis. Meanwhile relatives",
      "in India got the news and we received anxious phone calls. Next the surgeon referred me to the chemo therapist /",
      "radiation surgeon. By mid May, the radiation surgeon reviewed my",
      "medical history and set June 18th for radiation and chemo therapy. The",
      "chemo treatment would be done in four sittings with intervals of 3 weeks for",
      "each. She explained that dosage will be done using a mathematical computer model.",
      "The treatment and after-effects were explained to us.",
      "Usually I have to visit the clinical lab 2 days",
      "prior to therapy to ensure that all parameters were in range to withstand therapy.",
      "On the day of treatment a nurse would inject an intravenous fluid to contain",
      "nausea which may occur during treatment. The whole process usually took around",
      "4-5 hours. We usually took juice and food for the four hours which seemed much",
      "longer.",
      "I was informed that on completion of each therapy",
      "the following symptoms could occur. These symptoms varied from patient to",
      "patient.",
      "Terrific",
      "pain",
      "Loss of taste",
      "Nausea",
      "Loss",
      "of hair ultimately leading to Baldness but on completion of therapy hair growth",
      "resumes",
      "If",
      "there is a fever, we had to rush to the nearest medical center for required treatment.",
      "This should be done within one hour after the temperature reaches 101*F",
      "To avoid contacting any infection, it",
      "is better to avoid crowded places and people (including kids) with cold, cough,",
      "fever etc. My God! This meant I had to stay away from my grandchild who was my",
      "source of entertainment.",
      "Prior to chemo treatment, the",
      "doctor explained that I should drink plenty of fluids, eat protein rich food,",
      "though symptoms include lack of appetite and taste. I was asked to meet a",
      "social worker. The worker was very courteous and empathized with my distressed",
      "state of mind. She told me about the “Cancer Society” and the help they extended. Back home my husband contacted the",
      "cancer society and registered my name as a new Cancer patient. From that day",
      "onwards, I received booklets on breast cancer, treatment, diagnosis, details on",
      "chemo and radiation therapy. The cancer society was a great support as we",
      "received phone calls from patients who underwent this agony and survived.",
      "Each survivor",
      "narrated their experience and comforted me by sharing stories of their will",
      "power. With a bit of courage and co-operation from family one can easily face",
      "the after effects of chemo. Meanwhile I was reading all materials available on",
      "the web as well as booklets sent by Cancer society to understand what to",
      "expect.I had to eat healthy and bought a",
      "variety of foods including protein rich milk, juices, soups, fruits etc. I spoke",
      "to friends here and in India who also went through a similar experience. They",
      "often called me to share their insights and encouragement. All the support I",
      "received served as pillars of strength",
      "During my treatment I realized that",
      "every person had been through tough times and were willing to offer help. After",
      "waiting, on 18th June I went for my chemotherapy. A day earlier I started",
      "a tablet for 5 days starting on 17th June. I lost my taste buds and",
      "hence eating was impossible. However, I forced myself to take different types",
      "of food and tried whatever anyone suggested as beneficial for recovery.",
      "On the first day since I was told",
      "that the whole process will take 4 to 5 hours, I took necessary snacks, juice",
      "and water and was comfortably seated on a recliner seat. Initially I was administered",
      "intravenous anti-nausea fluid and anti-allergic capsules. This was followed by Cytoxan",
      "for about 2 hours and then Taxotere for another hour. The chief nurse there was",
      "monitoring me for reactions. The nurse provided lot of encouragement from the",
      "day I visited the oncology department. She monitored blood pressure,",
      "temperature and oxygen level every 15 minutes.",
      "My son and husband stayed with me during the treatment. Fortunately I",
      "had no reaction and left for home relieved. I was instructed to visit again",
      "next day to administer an injection to improve the white cells in the blood.",
      "I was at home, doing my chores and",
      "playing cards with family members. On the fourth day when we were playing",
      "cards, I felt pain in my spine. I felt as if someone was cutting me with a",
      "handsaw. The pain alternated from part to part. I went to bed and the unbearable",
      "pain persisted even with a pain killer. Everyone at home was looking at me with",
      "sad feelings and enquiring whether the pain subsided. I waited for a day and",
      "contacted the oncology department. The duty nurse prescribed vicodine for pain.",
      "But the pain occurred with irregularity. I decided to face all sufferings and",
      "around 15th day my taste buds came back to life. And the pain also subsided. I could not",
      "express my happiness in words when the pain subsided. Two days before the second chemo I",
      "visited the laboratory for blood sample analysis. A day prior to the second chemo I met",
      "with the Doctor who reviewed my blood report. After enquiring my experiences",
      "and examining me she said everything seems to be normal for continuing chemo.",
      "At this time we came across another",
      "cancer patient undergoing treatment. She informed us about cancer society and",
      "their voluntary transportation services. Armed with this information we",
      "contacted the cancer society. They promptly organized the volunteers. For each",
      "chemo we needed their service on three days – the day prior to, on and after",
      "the chemotherapy. This was a boon to us. The volunteers were surviving cancer",
      "patients. Two of them made as strong impression on us. One was an 80 year old lady",
      "who walked with difficulty but insisted on seating me first with the seat belt",
      "secured and then heading to her seat. Another person came from nearly 50 miles",
      "away and allocated two days in a week exclusively for the volunteer service.",
      "The volunteer commitment brought tears to my eyes at time. When we asked why",
      "they chose to do this, they answered that they want to give back to the",
      "community what they received. Wow! What an inspiration.",
      "On 9th July 2012, I went",
      "through the 2nd dosage of chemo. I had developed a schedule for the",
      "pain and taste loss by the 5th day of the treatment. This time I also",
      "noticed that my hair started falling in lumps.",
      "I felt pain in the root of the hair like someone pulling out a bunch of hair.",
      "The loss of hair was not confined to one area and the doctor confirmed that I",
      "could get rid of all the hair. The loss of hair and the change in physical",
      "appearance was an emotional journey for my near and dear ones more than me.",
      "However I took it as part of the journey and covered my hair with colored Bandanas",
      "(scarves). On the positive side, the pain in my scalp vanished. I shopped for pants",
      "and tops to match my bandanas to instill confidence – it is a physical",
      "transformation which requires solid iron mindset.",
      "I went through the four sittings",
      "with similar cycles of pain, loss of taste etc. But after each stage I was",
      "feeling tired and hence I increased my food intake to counter that tiredness. This",
      "made me realize the importance of nutrition and healthy food. This has changed my food habits till date. On",
      "completion of all sittings doctor examined me and prescribed Letrozole medicine",
      "for five years.",
      "After a 3 week interval I was",
      "called by the radiation Oncologist. She was a welcoming person who explained details",
      "about the radiation, side effects and recommendations to overcome it. She said",
      "that the whole process would take just 15 minutes and I needed to do this for",
      "21 week days at the same time. We were",
      "not sure how to manage transportation as cancer society was unable to get volunteers",
      "sometimes. While we were pondering this to avoid troubling our children for transportation,",
      "we met a regular patient who mentioned the possibility of using Anthem Blue",
      "cross’ transportation",
      "Once the treatment started, the",
      "doctor and attending nurse would mark the affected location for radiation. The",
      "whole process took about maximum fifteen minutes. During radiation period, the",
      "affected part became red. I was scared to view that in the mirror and applied",
      "lots of moisturizer (Lubriderm).",
      "At last on October 19th",
      "my treatment was complete and I left for India shortly after that.",
      "In the initial stages we were not",
      "aware that the treatment would take so long. We used to tell doctors that we",
      "were scheduled to return to India by March 2012. When the doctor said that we could",
      "leave, we were so happy. Immediately after returning home we confirmed our",
      "tickets and finalized the journey. My mind was flying in the skies, day",
      "dreaming to see our other son’s family, relatives, friends and our sweet home. I",
      "could not believe that I have crossed the critical period of the treatment",
      "successfully. On returning home, I continue",
      "to go for walks, focus on balanced nutrition, and attend religious meetings. I keep",
      "my mind occupied with productive work without much physical strain. My hair",
      "started growing immediately after stopping the chemotherapy and is growing",
      "faster after I applied Aloe Vera gel on my head.",
      "Every day I feel grateful for all those who were",
      "administering treatment like nurses, doctors, other paramedics and",
      "administrative staff. I recollect some of the patients who were taking",
      "treatment at the same time with me. Some of them were in advanced stages of",
      "cancer but were very brave. The cancer society, volunteers, cab drivers who waited",
      "patiently in medical center relatives, friends and survivors who gave me",
      "immense support were crucial for my recovery and will never be forgotten.",
      "My doctor initial words are still ringing in my ears",
      "- “Do not worry. Like the captain of the ship, I will coordinate the treatment.",
      "You leave all your worries on my shoulder. I will take care of you.” These were the words which gave me courage at",
      "a time when my confidence was shattered in a foreign country.",
      "Hope this posting helps those who are living with",
      "dreaded cancer. With determination and will power people can get over cancer or",
      "any other difficulty as our mind if such a powerful healer."
    ]
  },
  {
    "id": "ven-pongal",
    "title": "Ven Pongal",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2013-04-04",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/04/ven-pongal.html",
    "ingredients": [
      "1) Moong Dhal 1cup",
      "2) Rae Rice 4cups",
      "3) Ghee 3/4 cup",
      "4) Cashew nut 30 nos",
      "5) Salt To Taste",
      "6) Cumin seed 2 Table spoon",
      "7) Pepper 2 Tablespoon",
      "8)Ginger( choppedfine)2 Table spoon",
      "9) Green chilli(ct to long pieces) 2",
      "10) Curryleaf 20 nos",
      "11) Asafoedita 3/4 teaspoon"
    ],
    "steps": [
      "Dry roast Moong Dhal in a pan and mix with Rice.Wash well and add 12 cups of water and desired salt.Pressure cook this for 4 whistles.",
      "Remove fromfire.",
      "After opening the cooker,mash the cooked rice and Dhal well and keep aside Heat 3/4 cup of ghee.",
      "Addcashew,chopped chilli,ginger,pepper,cumin seed ,Asafoedita and curry leves.When the cashew turns brown,add this mixtureto the cooked Pongal and mix well."
    ],
    "notes": []
  },
  {
    "id": "paruppu-thogayal-rama-soundararajan-contribution",
    "title": "Paruppu Thogayal",
    "foodGroup": "chutneys-thovayals",
    "tags": [
      "Family Contribution"
    ],
    "contributor": "Family Member",
    "published": "2013-04-02",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/04/paruppu-thogayal-rama-soundararajan.html",
    "ingredients": [
      "Toor dhal - 3 spoons",
      "Channa dhal - 2 spoons",
      "Asafoetida - 1/4 spoons",
      "Red chillies - 2 pieces",
      "Black pepper - 5 pieces"
    ],
    "steps": [
      "Take thovaram paruppu more and kadala paruppu less",
      "Put asafoetida with 3 spoons oil",
      "Put red chilly and few black peppers",
      "Fry all the dhals till red and water after frying",
      "Grind all these after the dhals have cooled in the water for 5-10 minutes"
    ],
    "notes": []
  },
  {
    "id": "jeera-rasam-rama-soundararajan-contribution",
    "title": "Jeera Rasam",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Family Contribution"
    ],
    "contributor": "Family Member",
    "published": "2013-04-02",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/04/jeera-rasam-rama-soundararajan.html",
    "ingredients": [
      "Tamarind - small amla size",
      "Salt to taste",
      "Jaggery (optional)",
      "Asafoetida",
      "Rasam powder - 2 spoons",
      "Tomato - 1",
      "Curry leaf - 10 leaves",
      "Jeera - 1 spoon",
      "For Grinding:",
      "Jeera / cumin seeds - 2 spoons",
      "Toor dhal - 2 spoons",
      "Curry leaf - 5- 8 leaves"
    ],
    "steps": [
      "Add salt to tamarind water and mix well",
      "Add curry leaf and asafoetida to this mixture",
      "Cut 1 tomato into small pieces and add to the mixture",
      "Add 2 spoons rasam powder to this mixture and boil",
      "For grinding take 1.5 spoons Jeera, Toor dhal and curry leaf and grind in the mixer.",
      "Pour the ground items with boiling rasam.",
      "For the seasoning: Pour ghee and heat it with mustard, urad dhal and curry leaves."
    ],
    "notes": []
  },
  {
    "id": "pavakkai-pitlai-rama-soundararajan-contribution-or-puli-kootu",
    "title": "Pavakkai Pitlai (Puli Kootu)",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Family Contribution"
    ],
    "contributor": "Family Member",
    "published": "2013-04-02",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2013/04/pavakkai-pitlai-rama-soundararajan.html",
    "ingredients": [
      "Pavakkai or bitter melon",
      "Channa Dhal - 1 handfuls (Kadala paruppu)",
      "Toor dhal boiled - 1 small cup",
      "Tamarind water",
      "Salt to taste",
      "Turmeric powder - 1/2 teaspoon",
      "Curry leaves",
      "Sugar - optional - 1 teaspoon",
      "asaefoetida - 1/4 spoon",
      "For Grinding",
      "Coconut scrapings - 1 handful",
      "Dhaniya or coriander seeds - 1 handful",
      "Red chilly - 3 pieces or add more for making it a spicy dish",
      "Channa dhal - 1 handful",
      "Seasonings with: fried mustard seeds, fried urad dhal 1 spoon and curry leaves",
      "For grinding:",
      "Fry 2 pieces asoefoetida (or 1/4 spoon powder), coriander seeds, red chilly and 1 handful channa dhal till it turns red",
      "Add grated coconut 1 handful to the fried mixture and grind all these in the mixer. Add tamarind water if available for grinding"
    ],
    "steps": [
      "Cut pavakkai or bitter melon into small pieces after taking off the seeds.",
      "You can leave the seeds on as it is good for health.",
      "Boil pavakki in water to make it less bitter and drain the water. (No draining necessary for other vegetables like pooshanikai pumpkin).",
      "Pour cold water over pavakkai and wash completely.",
      "Put tamarind water in the pavakkai till the vegetable is completely immersed in the tamarind water.",
      "Add salt, turmeric powder, 1 handful of channa dhal, curry leaves to the boiling mixture and boil nicely",
      "If you have boiled toor dhal, add it to the boiling mixture (can avoid if you do not have this)",
      "Add 1 spoon sugar",
      "Add the ground items to the boiling mixture",
      "Season the dish with fried mustard seeds, 1 spoon urad dhal and curry leaves.",
      "You can also use the same recipe with Chick peas and Pumpkin for puli kootu.",
      "You dont have to drain the boiled vegetable water for this vegetable"
    ],
    "notes": []
  },
  {
    "id": "coconut-rice",
    "title": "Coconut Rice",
    "foodGroup": "rice-dishes",
    "tags": [
      "Quick & Instant"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-11-29",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/11/coconut-rice.html",
    "ingredients": [
      "Red chilli 6",
      "Ginger a",
      "bit - 1 inch",
      "Green chilli 2",
      "Mustard 2tea",
      "spoon",
      "Channa Dhal 2",
      "table spoon",
      "Urad Dhal 1",
      "table spoon",
      "Asafoedita 1/2",
      "teaspoon",
      "Rice 3",
      "cups",
      "Oil 2",
      "table spoon",
      "Curry leaf 12nos"
    ],
    "steps": [
      "Wash and cook the rice and spread it in a wide",
      "mouthed vessel.",
      "Heat the oil and season red chiili, mustard,channa dhal,uraddhal",
      "asafoedita and cut green chilli.",
      "Add this with the instant ready mix coconut",
      "powder to the cooked rice.",
      "Mix well by adding 1/4 teaspoon of sugar.",
      "Now taste it",
      "and add salt if necessary."
    ],
    "notes": []
  },
  {
    "id": "jackfruit-payasam",
    "title": "Jackfruit payasam",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-02-07",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/02/jackfruit-payasam.html",
    "ingredients": [
      "Jack fruit cut into small pieces (or pulp) - 4 cups",
      "Jaggery - 3 cups",
      "Water - 1/2 cup",
      "Coconut milk - 3 cups",
      "Cardamom powder - 2 teaspoons",
      "Broken cashew nuts - 5 tablespoons",
      "Dry ginger powder - 1 teaspoon",
      "Ghee - 1 tablespoon"
    ],
    "steps": [
      "Pressure cook the jack fruit pieces for 20 minutes",
      "Remove and grind it in a mixer for 5 minutes",
      "Keep it aside.",
      "Melt the jaggery with 1/2 cup of water to double thread consistency and strain it to remove the dust",
      "Now mix jackfruit mass with jaggery syrup and keep it on stove",
      "Keep stirring for 30 minutes",
      "Now the mixture will become thick like idly batter",
      "Then keep a pan on the stove",
      "Add ghee and roast the cashewnuts to golden color",
      "Now add the coconut milk to the jackfruit mixture with cardamom powder, dry ginger powder and allow it to summer for 5 minutes",
      "Never allow it to boil for a long time",
      "Over boiling will cause curdling of coconut milk",
      "Garnish with the roasted cashewnuts to serve"
    ],
    "notes": [
      "பலாபழம் பாயசம்",
      "Note: To increase the taste of payasam, roast 2 tablespoons of moong dhal and pressure cook till it becomes soft. Then add this along with the jackfruit mix and stir well"
    ]
  },
  {
    "id": "ladies-finger-poriyal-okra-poriyal",
    "title": "Ladies finger poriyal (Okra Poriyal)",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Diabetic-Friendly"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-02-07",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/02/ladies-finger-poriyal-okra-poriyal.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjlguWQijLVc6fgOkXgAijNFHe9JcCC7duzy3_-G6Xn2his47QA8WEbyyEvv2GC385Eb0vyTvWiyxVk-AqTeVmaqNmz25uieh96urgkohXKphsC3ZaDMBFyhJhipK9PfQCn-0tC6ctwwAw/s1600/Ladies+Finger+poriyal+(2).JPG"
    ],
    "ingredients": [
      "Ladies finger or Okra - 500 gms",
      "Chopped onions - 1 cup",
      "Coconut scrapings - 4 tablespoons",
      "Cumin seeds - 2 teaspoon",
      "Garlic - 3 pods (optional)",
      "Mustard - 1 teaspoon",
      "Urad dhal - 1 tablespoon",
      "Curry leaf - 10 leaves",
      "Salt - to taste",
      "Turmeric powder - 1 teaspoon",
      "Chilli powder - 3/4 teaspoon",
      "Oil - 2 tablespoon",
      "Curd (Yogurt) - 1 tablespoon"
    ],
    "steps": [
      "Wash and cut the okra to 1 inch length pieces.",
      "Heat oil in a pan and add the seasonings one by one",
      "Then add onions and the cut okras with salt and turmeric powder",
      "Mix well and sprinkle the yogurt on the top to avoid the vegetable sticky",
      "Close with lid and reduce the flame to minimum temperature for 10 minutes",
      "Keep stirring occasionally",
      "Meanwhile grind coconut and cumin seed coarsely without adding water and add this to the cooked okras",
      "Now add the chilli powder and curry leaves.",
      "Mix well and keep on the stove for 10 more minutes at the same heat",
      "Now remove and serve with your rice and sambar, rasam or other gravy"
    ],
    "notes": [
      "NOTE: For diabetic people you can add the diabetic kootu powder instead of coconut"
    ]
  },
  {
    "id": "beans-paruppu-usili",
    "title": "Beans Paruppu Usili",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-02-01",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/02/beans-paruppu-usili.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjxeeOt_c9CJ_JbMMVUd-PaGiWSkCmKlU3XNV1MoemycI3uXYas5XXgKYaTlOEQRON11GXS3oJBjkvdi2O6w0i33yp4MfVz0Gf2JoilndpudAQAudWKpzW-j08MJAAEsuPowcMw2UONvQY/s1600/Beans+Paruppu+usili.JPG"
    ],
    "ingredients": [
      "Beans (finely cut) - 3 cups",
      "Toor dhal - 3 Tablespoons",
      "Channa Dhal - 1.5 tablespoons",
      "Chilli powder- 1.5 teaspoons",
      "Salt to taste",
      "Turmeric powder - 3/4 teaspoon",
      "Mustard - 3/4 teaspoon",
      "Urad dhal - 2 teaspoon",
      "Asafoetida - 1/2 teaspoon",
      "Curry leaves - 12 nos",
      "Oil - 3 tablespoon"
    ],
    "steps": [
      "Soak toor dhal and channa dhal for about 2 hours",
      "Wash and grind coarsely with chilli poweder and salt by adding 3 tablespoons of water",
      "Never add excess water to avoid the mass becoming sticky",
      "Now heat 1 tablespoon of oil and saute the ground mixture for 5 minutes by stirring constantly",
      "Remove and steam for 10 minutes",
      "Cool and grind it in the mixture for 3 minutes without adding water",
      "Now the content will be a very soft powder. keep it aside",
      "Wash and cook the beans in 1 cup of water with little salt and turmeric powder till it becomes soft",
      "Heat 2 tablespoon of oil in a pan and season with urad dhal and mustard",
      "Add curry leaves and put the soft dhal powder and stir for 3 minutes.",
      "Now add the cooked beans without water and stir well to get a uniform mixture",
      "Now the colorful tasty paruppu usili is ready to eat."
    ],
    "notes": [
      "பீன்ஸ் பருப்பு உசிலி"
    ]
  },
  {
    "id": "simple-chukku-coffee-dry-ginger-concoction",
    "title": "Simple Chukku Coffee (Dry Ginger Concoction)",
    "foodGroup": "remedies-wellness",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-02-01",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/02/simple-chukku-coffee-dry-ginger.html",
    "ingredients": [
      "Tulsi or Mint leaves - 12 leaves with stem",
      "Dry Ginger - 100 grams",
      "Coriander Seeds - 50 gms",
      "Black pepper - 25 gms",
      "Karuppatti (black jaggery) - 500 gms"
    ],
    "steps": [
      "Dry grind and store the dry ginger, coriander seeds and black pepper in an airtight container.",
      "Boil 6 cups of water and add 6 to 8 teaspoons of ground powder.",
      "Add black jaggery approximately 8 teaspoons or according to the individual taste",
      "Allow it to simmer for 20 minutes",
      "Now 3 cups of chukku coffee is ready",
      "1/4 cup of warm milk can be added if required just before drinking"
    ],
    "notes": [
      "சுக்கு காபி",
      "Note: Always prepare the chukku coffee as fresh as possible. Never reheat it once milk is added since milk will get curdled. This is a stimulant for the digestive system."
    ]
  },
  {
    "id": "pidi-kozhakattai-for-diabetics",
    "title": "Pidi Kozhakattai for Diabetics",
    "foodGroup": "snacks-savories",
    "tags": [
      "Diabetic-Friendly"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/pidi-kozhakattai-for-diabetics.html",
    "ingredients": [
      "Whole wheat Rava - 2 cups",
      "Coconut scrapings - 1 cup",
      "salt - to taste",
      "Oil - 2 teaspoon",
      "Red chilli - 4 to 5 nos (broken to small pieces)",
      "Channa dhal - 2 tablespoons",
      "Muustard - 1 teaspoon",
      "Asaefoetida - 3/4 teaspoon",
      "Curry leaves - 10 nos"
    ],
    "steps": [
      "Roast rava for 5 minutes in a dry pan and keep aside",
      "Heat oil in a pan and season with mustard, chilli, channa dhal and asafoetida",
      "Add curry leaves and add 2 cups of water and allow it to boil",
      "Now add rava, salt and stir well to avoid lumps",
      "After10 minutes when rave is cooked about 3/4th, add coconut scrapings and mix well",
      "Remove from stove",
      "Take one lime sized ball of dough and hold it in your hand",
      "Press with your fingers to give the impression on the dough (like a pidi)",
      "Make as many balls as possible and steam it in an idli cooker for 10 to 15 minutes",
      "Remove and serve with tomato or onion chutney"
    ],
    "notes": [
      "பிடி கொழக்கட்டை"
    ]
  },
  {
    "id": "mullu-murukku",
    "title": "Mullu Murukku",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/mullu-murukku.html",
    "ingredients": [
      "Rice - 2 cups",
      "Channa dhal - 1.5 cups",
      "Moong dhal - 1.5 cups",
      "Cumin seed or seasme seeds - 3 teaspoons",
      "Asafoetida powder - 1 teaspoon",
      "Oil - for frying approximately ( 500 ml)",
      "Salt - to taste",
      "Ghee or butter - 2 teaspoon"
    ],
    "steps": [
      "Clean and dry grind rice and both the dhals to a very fine powder and sieve well",
      "Add salt, asafoetida, ghee, cumin seeds and 1 cup of water",
      "Mix well to make a soft dough",
      "Heat the oil in a pan.",
      "Keep one orange size ball of the dough in a murukku presser and press to make a mullu murukku on a greased small plate.",
      "Now slowly transfer the murukku into the hot oil and turn aside till it is cooked crispy.",
      "Remove and store in airtight container",
      "In the place of water coconut milk can be added to enhance the taste",
      "This murukku will become golden yellow in colour"
    ],
    "notes": [
      "முள்ளு முறுக்கு"
    ]
  },
  {
    "id": "pidi-kozhakattai",
    "title": "Pidi Kozhakattai",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/pidi-kozhakattai.html",
    "ingredients": [
      "Parboiled Rice - 2 cups",
      "Coconut scrapings - 3 cups",
      "Channa Dhal - 2 tablespoon",
      "Mustard - 1 teaspoon",
      "Asafoetida - 1 teaspoon",
      "Red chilli - 4 to 5 nos (broken to small pieces)",
      "Curry leaf - 10 leaves",
      "Salt to taste",
      "Oil - 1 tablespoon"
    ],
    "steps": [
      "Soak the rice for 3 hours.",
      "Wash well and wet grind it to rava consistency with salt",
      "Heat oil and season with mustard, asafoetida, channa dhal, red chili and curry leaves",
      "Add the ground rava and stir well to avoid lumps",
      "Keep storring for 10 minutes till it becomes thick and non-sticky",
      "Now remove from fire and add coconut scrapings",
      "Mix well.",
      "Take one lime sized ball of the dough and hold it in your hand",
      "Press with your fingers to give impression on the dough like a pidi.",
      "Make as many balls as possible and steam it in an idli cooker for 10 to 15 minutes",
      "Remove and serve with tomato or onion chutney"
    ],
    "notes": [
      "பிடி கொழக்கட்டை"
    ]
  },
  {
    "id": "oats-and-vegetable-oothappam",
    "title": "Oats and Vegetable oothappam",
    "foodGroup": "tiffin-breakfast",
    "tags": [
      "Diabetic-Friendly"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/oats-and-vegetable-oothappam.html",
    "ingredients": [
      "Oats - 2 cups",
      "Shredded Cabbage, Cauliflower and Carrots - 2 cups",
      "Yogurt drink (Karoun in Indian stores) or Buttermilk - 1/2 cup",
      "Salt to taste",
      "Chopped onions - 3 tablespoons",
      "Green chillies (chopped) -0.5 teaspoon",
      "Chopped coriander leaves - 2 teaspoons",
      "Channa dhal - 1 tablespoon",
      "Mustard - 0.5 teaspoon",
      "Urad dhal - 1 teaspoon",
      "Oil - for seasoning"
    ],
    "steps": [
      "Mix oats salt and yogurt drink to dosai batter consistency and keep aside",
      "Now season mustard, urad dhal and chhan dhal with 2 teaspoons of oil",
      "Add finely chopped onion, green chillies and sautee for 3 minutes",
      "Now add all other shredded vegetables and keep stirring till all the vegetables are partially cooked",
      "Add little salt and blend this mixture with the oats batter and add chopped coriander.",
      "Water can be added if necessary.",
      "Now keep a pan on the stove and pour 1 laddle of batter and spread it to 1/4 inch thick oothapam.",
      "Add 1/2 teaspoon of oil and turn other side till it becomes golden color and cooked evenly",
      "This can be served with tomato chutney, coriander chutney and this is a high fiber diet for diabetics."
    ],
    "notes": [
      "ஒஅத்ஸ் கயிகரி உட்டபம்"
    ]
  },
  {
    "id": "coconut-thirattupal",
    "title": "Coconut Thirattupal",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/coconut-thirattupal.html",
    "ingredients": [
      "Coconut scrappings: 2cups",
      "Milk: 2 cups",
      "Jaggery: 1/2 kg",
      "Roasted Moong Dhall Powder: 1cup",
      "Ghee: 1 cup",
      "Cardamom Powder:2Teaspoons",
      "Roasted Cashew nut: 2Tablespoons"
    ],
    "steps": [
      "Grind coconut scrappings with milk for about 5 minutes and keep aside.",
      "Keep a thick bottom vessel on the stove and add 2 Teaspoon of Ghee.",
      "Add the ground mixture and Keep stirring for about 20 minutes.",
      "Add jaggeryand again continue the same procedure till the mixture becomes Iddly batter consistency.",
      "Now springle the roasted Moong dhal powder and mix well.",
      "Keep adding the rest of the ghee till the entire mixture does not stick to the sides of the vessel.",
      "Add cardamom powderand cashew nut and mix well.",
      "Remove from the stove."
    ],
    "notes": [
      "தேங்காய் திரடிபால்"
    ]
  },
  {
    "id": "urad-dhal-kazhi",
    "title": "Urad Dhal Kazhi",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/urad-dhal-kazhi.html",
    "ingredients": [
      "Raw rice: 11/2 cups",
      "Uraddhal: 1/2 cup",
      "Palm jaggery: 4cups",
      "Water: 2cups",
      "Gingely oil:11/2 cups"
    ],
    "steps": [
      "Dry grind Rice and Dhal together to fine powder.",
      "Melt the palm jaggery with water and strain through a fine sieve to remove the dirt from jaggery",
      "Heat 1/2 cup oil and add Rice and Dhal powder.Keep stirring for 5 minutes.",
      "Add the jaggery syrup and mix quickly to avoid lumps.",
      "Keep stirring by adding 2 table spoon of oil for every 5 minutes till the mixture becomes to Halwa consistency",
      "Use the entire amount of oil when the mixture is in stove.",
      "When the mixture does not stick to the hand,it is the right time to remove from the stove.",
      "Total cooking time will be approximately 30 minutes.",
      "Application:",
      "Taken as snack"
    ],
    "notes": [
      "உளுந்து கழி"
    ]
  },
  {
    "id": "household-hints-keep-your-chinaware-sparkling",
    "title": "Household Hints: Keep your chinaware sparkling",
    "foodGroup": "household-hints",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/household-hints-keep-your-chinaware.html",
    "ingredients": [],
    "steps": [],
    "notes": [
      "While cleaning the chinaware add vinegar (2 tablespoons) to the soap water or dish washing liquid and soak for 5 to 10 minutes. Scrub with a sponge and rinse well. The dishes will become sparkling clean"
    ]
  },
  {
    "id": "household-hints-remove-oil-stains-from-cloth",
    "title": "Household Hints: Remove oil stains from cloth",
    "foodGroup": "household-hints",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/household-hints-remove-oil-stains-from.html",
    "ingredients": [],
    "steps": [],
    "notes": [
      "As soon as the oil is splashed on your dress or cloth, sprinkle talcum powder liberally and keep aside for 1 hour. Now dust away the powder and give a rinse with soap water and dry well. You will be surprised that the oil stain vanishes."
    ]
  },
  {
    "id": "household-hints-peeling-onions",
    "title": "Household Hints: Peeling onions",
    "foodGroup": "household-hints",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/household-hints-peeling-onions.html",
    "ingredients": [],
    "steps": [],
    "notes": [
      "Peel the onions and keep them immersed in a bowl of water or in the refrigerator for about 15 minutes. Now you can cut the onions without shedding tears"
    ]
  },
  {
    "id": "household-hints-peeling-garlic",
    "title": "Household Hints: Peeling Garlic",
    "foodGroup": "household-hints",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/household-hints-peeling-garlic.html",
    "ingredients": [],
    "steps": [],
    "notes": [
      "Keep the garlic pods in the microwave oven for 30 seconds. Remove and you will find how easy it is to remove the skin of the garlic"
    ]
  },
  {
    "id": "household-hints-keep-your-dining-table-clean",
    "title": "Household Hints: Keep your dining table clean",
    "foodGroup": "household-hints",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/household-hints-keep-your-dining-table.html",
    "ingredients": [],
    "steps": [],
    "notes": [
      "After cleaning the table with a damp cloth, use 1 teaspoon of powdered camphor and sprinkle all over the table. Keep for 5 minutes and wipe off with a dry cloth. Flies, ants and mosquitoes will run away from the smell."
    ]
  },
  {
    "id": "savory-sukian-sooyan-for-diabetics",
    "title": "Savory Sukian (sooyan) for Diabetics",
    "foodGroup": "snacks-savories",
    "tags": [
      "Diabetic-Friendly"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/savory-sukian-sooyan-for-diabetics.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5_w9Fn9kx9QXV2AY8QaivgIxy17PpmxyCzCBXKIiEvrmTT8ARqsFKkq5Bw3UQF1wtoGLODSi-WxB_w99ssV4xKSkdBoDYdv7lCsMvOp7vopMc7hNJHgcYK64PUGDsv8DNk0S22ceqTC0/s1600/Sugiyan+sweet.JPG"
    ],
    "ingredients": [
      "Green gram dhal - 2 cups",
      "Green chilly - 2 nos",
      "Ginger - 1/2 inch bit",
      "Salt to taste",
      "Raw rice - 0.5 cups",
      "Urad dhal - 1 tablespoon",
      "Turmeric powder - 0.5 teaspoons",
      "chilly powder - 0.5 teaspoon",
      "Coriander leaves - 2 tablespoon (Chopped)",
      "Oil - for frying",
      "Asadoetida - 0.5 teaspoons"
    ],
    "steps": [
      "Wash and cook dhal and drain water",
      "Grind salt, ginger and green chilly coarsely and add this to the cooked dhal",
      "Mash it with a spoon",
      "Mix chopped coriander and make them to lemon size balls and keep aside",
      "0.5 teaspoon of lemon juice can be added if you wish",
      "Soak rice and urad dhal together for 3 hours",
      "Wash and grind with salt, red chill powder, turmeric powder and asafoetida to a batter consistency",
      "Heat oil and dip the dhal balls in the batter and drop one by one in the hot oil",
      "Fry the balls to golden color",
      "Keep turning the balls in the oil for uniform frying",
      "Serve with tomato ketchup or mint chutney"
    ],
    "notes": []
  },
  {
    "id": "sweet-sukiyan",
    "title": "Sweet Sukiyan",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/sweet-sukiyan.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhTdyqouLabq3z1wtR3QAX26aDmOdUM2Bikoy1OpNdZAzZSbWRGni8Aj-A39Ght8C1zbYXJ3AemQIDuh0pnNoVlVbOwHlSTmhGKr3070-aMhAQjhWLkpZQXf0rLVgbwq72QY5Ie3ewkruw/s1600/sugiyan.JPG"
    ],
    "ingredients": [
      "Channa Dhal - 2 cups",
      "Raw Rice - 1/2 cup",
      "Urad Dhal - 1 tablespoon",
      "Jaggery - 1.5 cups",
      "Cardamom powder - 1 teaspoon",
      "Oil for frying - 2 cups",
      "Salt to pinch",
      "Sugar - 1 teaspoon"
    ],
    "steps": [
      "Soak rice and urad dhal together for 3 hours",
      "Grind it to paste by adding sugar and salt",
      "Make it to a batter consistency and keep aside",
      "Heat jagger with 0.5 cups of water to a thick syrupy consistency and filter it to remove the dirt",
      "Wash and cook channa dhal soft",
      "Filter the water and mash the dhal with the spoon and add to jaggery syrup with cardamom powder",
      "Heat this mixture on the stove and keep stirring",
      "When the mixture is thick, remove and cool",
      "Make it into lime size balls",
      "Now heat the oil well",
      "Dip each dhal ball into the rice batter and add 4 - 5pieces and deep fry till it becomes golden color.",
      "Every now and then turn the balls slowly so that they will be uniformly brown."
    ],
    "notes": [
      "சுசியன் / சுகியன்"
    ]
  },
  {
    "id": "rasam-powder",
    "title": "Rasam Powder",
    "foodGroup": "podis-pickles",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/rasam-powder.html",
    "ingredients": [
      "Red chilli - 2 cups",
      "Coriander seeds - 3 cups",
      "Pepper - 3 tablespoons",
      "Cumin seeds - 3 tablespoons",
      "Toor dhal - 3 tablespoons & Asafoetida - 1 tablespoon (Dry roast both the toor dhal and asafoetida to golden color in a pan)"
    ],
    "steps": [
      "Add all this ingredients together and grind coarsely in a dry grinder",
      "Mix well and store it in an airtight container"
    ],
    "notes": [
      "ரசம் பவுடர்"
    ]
  },
  {
    "id": "more-kozhambu",
    "title": "More Kozhambu",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2012-01-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2012/01/more-kozhambu.html",
    "ingredients": [
      "Butter Milk or Sour Yogurt - 3 cups",
      "Coconut scrapings - 2 tablespoons",
      "Rice - 3 tablespoons",
      "Toor Dhal - 1 tablespoon",
      "Coriander seeds - 2 teaspoons",
      "Cumin seeds - 2 teaspoons",
      "Ginger - 1/2 inch bit",
      "Green chillies (or Thai chillies) - 7 numbers",
      "Coriander leaves chopped - 3 teaspoons",
      "White pumpkin புஷநிகை or Chayote Squash Peeled and cut into 2 inch cubes - 2 cups",
      "Curry leaves - 7 nos",
      "Oil - 1 tablespoon",
      "Mustard seeds - 2 teaspoons",
      "Urad dhal - 2 teaspoon",
      "Red chilli - 2 nos",
      "Asafoetida - 3/4 teaspooon",
      "Turmeric powder - 3/4 teaspoon",
      "Salt - to taste",
      "Chopped onion 1 tablespoon",
      "Asafoetida - a pinch"
    ],
    "steps": [
      "Grind ginger, rice, coriander seeds, green chillies, coconut scrapings, chopped onions and toor dhal to a paste",
      "Mix well and add this to the yogurt with turmeric powder, asafoetida and salt.",
      "Keep this on the stove and allow this mixture to raise up and immediately remove from fire",
      "Steam the cut vegetables separately and add this to the gravy.",
      "Season mustard, urad dhal, red chilly and curry leaves with a little oil",
      "Add the seasoning to the more kozhambu",
      "Garnish with coriander leaves",
      "If using okra, sautee the okra with oil and little salt till it cooks well and add to the gravy in the place of the pumpkin",
      "You can also add 10 masala vadais instead of vegetables to the gravy"
    ],
    "notes": [
      "மோர் கொழம்பு"
    ]
  },
  {
    "id": "thenkuzhal",
    "title": "Thenkuzhal",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-12-12",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/12/thenkuzhal.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgZJAcAdKs-39qnyOcxmGgKwBwoWZ2nL51-aDIsGOPiFDT72qRRFORGJJ5TmempW2-IfX1xtloab_q3ZNZgbkjTi1KIZZRlqsd632X9DlbtwfsCkCvHj3xFAcUzmB-BT3z7Dhla7D_SJYg/s1600/DSCF0334.JPG"
    ],
    "ingredients": [
      "Idli Roce - 4 cups",
      "Urad dhal - 1.5 cups",
      "Asafoetida - 0.5 teaspoon",
      "Salt - to taste",
      "Cumin seed or Sesame seed - 1 teaspoon",
      "ghee or butter - 2 teaspoons",
      "Oil for frying",
      "Water - sufficient to make dough consistency"
    ],
    "steps": [
      "Do not wash but wipe dhal and rice with a clean napkin three times",
      "Dry grind them to a very fine powder",
      "Sieve and add salt, asafoetida, cumin or seasme seed, butter or ghee with required water to make a soft dough.",
      "Knead the dough well to make it uniformly mixed",
      "Now heat the oil in a pan",
      "Take one orange size ball of the dough and press it to a thenkuzhal in a ladle or small plate and drop them one by one in the hot oil",
      "Allow them to fry.",
      "You can fry 4 pieces at one time",
      "Turn both sides to get uniform crispy texture.",
      "Store it in an airtight container when they become warm."
    ],
    "notes": []
  },
  {
    "id": "keerai-charu",
    "title": "Keerai charu",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-12-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/12/keerai-charu-ingredients-fresh.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhDTHOcHBtHI89TXRxXcqLC9vvnbSWgSKdHflx6qXVmezKQPqa2s-9IPp9bMfXIQgI-7Hkvqa7mL6H98nn_2AyTpidTn87g7WjnWY7I_BbbHelg9E3CWAdljNXJmzON0YjCR8FaarK1INc/s1600/keerai+charu.JPG"
    ],
    "ingredients": [
      "Fresh Greens(Spinach)-1 bundle",
      "Fenugreek-1/2 teaspoon",
      "Chopped onion-1 cup",
      "Asafoeditta-1/2 teaspoon",
      "Red chilli (broken)-15 nos",
      "Turmeric powder-1/2 teaspoon",
      "Tamarind-1 lime size ball",
      "Uraddhall--2teaspoon",
      "Oil-for seasoning",
      "Mustard-1 teaspoon",
      "Jaggery-1/2 teaspoon"
    ],
    "steps": [
      "Wash and cut the greens to fine pieces and keep aside.",
      "Heat one table spoon of oil and add broken chilli ,fenugreek and asafoeditta.",
      "When roasted add the chopped onion and saute for 5 minutes.",
      "When onion is glossy add the washed greens and salt.",
      "Take the extract from the tamarind for about 3 to 4 cups.",
      "Add to the sauted onion mixture",
      "Allow it to boil by adding very little jaggery till the greens are cooked thoroughly.",
      "Remove from the stove",
      "Season with mustard and urad dhall by heating oil in a pan",
      "Add this to the gravy",
      "Application:",
      "This will go well with rice and puri"
    ],
    "notes": [
      "கீரை சாறு"
    ]
  },
  {
    "id": "cutlet-easy-method-with-left-over-vegetables",
    "title": "Cutlet (Easy method with left over vegetables)",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-12-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/12/cutlet-easy-method-with-left-over.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEimUo8JvqF91H9Ju5-_0SP-5as1JXe8Dtd_uoknUzlzkNNhTCnVH47hJ3JuMH23RdACgs5Eg7xW90eaqcePqFrm6SwVV8RFR3QvhXMCMHBxSYv66zAs5x-VgJLCPM9FhAWsuvHDfX_kvLU/s1600/DSCF0242.JPG"
    ],
    "ingredients": [
      "Left over cabbage, carrot poriyal cooked for lunch or dinner",
      "Boied potato-2nos",
      "Chopped onion-1 cup",
      "Green chilli- 4",
      "Garlic pod-4",
      "Ginger- one bit",
      "Garam masala powder-1/2 teaspoon",
      "Turmeric powder-1/2 teaspoon",
      "Leftover Bread( any variety)-3slice",
      "Channadhal powder-1 tablespoon",
      "Rice or corn flour-2 tablespoon",
      "Coriander leaves-For garnishing",
      "Salt-to taste",
      "Oil- for shallow frying"
    ],
    "steps": [
      "Grind chiili,Garlic pod,ginger,garam masala powder together.",
      "Saute onion with little oil",
      "Add the ground mixture ,boile potato,salt,turmeric powder,left over vegetables.",
      "Mix well",
      "Add bread,channadhal powder.rice or corn flour and mix well to form solidness.",
      "Take one lime size mass and press it to 3/4 \" thickness and shallow fry in apan",
      "urn both sides to get a uniform golden color",
      "Garnish with coriander leaves and serve with chilli orTomato sauce"
    ],
    "notes": []
  },
  {
    "id": "bajji",
    "title": "Bajji",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-12-04",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/12/bajji.html",
    "ingredients": [
      "Potato - 1 Big",
      "Onion - 1 medium",
      "Bell pepper / Capsicum - 1",
      "Green banana / Vazhakai - 1",
      "Channa powder - 3 cups",
      "Rice powder - 3/4 cup",
      "Maida powder - 1/2 cup",
      "Ginger - 1 inch bit",
      "Green chilli - 4 to 5 nos",
      "Salt - to taste",
      "Asafoetida - 3/4 teaspoon",
      "Oil for frying",
      "Chopped coriander leaves - 1 cup",
      "Turmeric powder - 1.5 teaspoons"
    ],
    "steps": [
      "Grind chilli, ginger to a fine paste",
      "Add salt,chennadhal powder,rice flour ,asafoeditta and turmeric powder.",
      "Add water to make to Idly batter consistancy.",
      "Add coriander leaves and keep aside.",
      "Peel and slice all vegetables to 1/4\" thickness.",
      "Heat oil in apan.",
      "When it is hot dip the vegetable slices in the mixed batter and drop them into the oil.",
      "Fry them till it becomes golden colour.",
      "Drop 6 to 7 pieces at a time.",
      "Remove and spread over paper napkin before serving.",
      "Application:",
      "This is a snack and can be served at any time.",
      "Also go well with even Lunch and Dinner."
    ],
    "notes": []
  },
  {
    "id": "multi-nutrient-kanji-powder",
    "title": "Multi-nutrient Kanji powder",
    "foodGroup": "remedies-wellness",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-12-04",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/12/multi-nutrient-kanji-powder.html",
    "ingredients": [
      "Sago -20 gms",
      "Fried grams - 200 gms",
      "Almonds - 50 gms",
      "Pista - 50 gms",
      "Ragi - 100 gms",
      "Saffron - 1 teaspoon",
      "Roasted Peanut - 1 Tablespoon"
    ],
    "steps": [
      "Heat a pan, add sago and roast till it become puffy.",
      "Now add ragi and dry roast till it becomes crunchy",
      "Switch off the flame and add all the other nuts to the warm pan for 5 minutes.",
      "Now grind this mixture to a fine powder with saffron.",
      "Store it in an air tight container",
      "Take 1 tablespoon and mix it in one cup of water and boil this in a low flame till it gets cooked",
      "This procedure may take 5 to 10 minutes - keep stirring to avoid lump formations.",
      "Remove from the stove and add the required sugar and milk and serve."
    ],
    "notes": []
  },
  {
    "id": "dahi-vada",
    "title": "Dahi Vada",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-12-04",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/12/dahi-vada.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjUq1Roo0rLculRrrN3KIc1n0iKeyhQzBXeWIFbqvcVqjdM6adV-xjxUVmIlbftYMT0Fd089gA4qlIx00gNwLoc2DHjAF3MjEsejk84kOvaebxpXWAAI9CTJXZM6JcCQEgf2b2f3dwv3Xw/s1600/DSCF0326.JPG"
    ],
    "ingredients": [
      "Urad dhal washed and soaked for 2 hours - 2 cups",
      "Green chillies - 3 nos",
      "Ginger - 1/2 \"bit",
      "Asafoetida - 1/2 teaspoon",
      "Coconut Scrapings - 1 tablespoon",
      "Curryleaves-10 nos",
      "Mustard-1/2 teaspoon",
      "Yogurt(curd)-4 cups",
      "Sugar-1pinch",
      "Cumin seeds-1 teaspoon",
      "Broken pepper-1/2 teaspoon",
      "coriander leaves-for garnishing",
      "Oil-2 cups"
    ],
    "steps": [
      "Grind the given dhall to a puffy mass in the grinder by adding water in small quantity with 5 minutes interval.",
      "Grind urad dhall for 25 minutes.",
      "Add salt,broken pepperand cumin seed and mix well.",
      "Heat oil in a pan.",
      "Take Dhal mass of big lime size and press it on a greased plastic sheet or Bananaleaf to 1/2 \" thick pieces.",
      "Slowly drop one by one and allow it to fry for one minute.",
      "When the vada becomes golden brown turn to the next side till it becomes golden color.",
      "Now remove from the fire and place it on a tissue paper on a plate to remove excess oil.",
      "Now grind ginger, chilli, sugar, coconut and salt to taste coarsely.",
      "Beat the curd and add the ground mixture and mix well.",
      "Heat 1 teaspoon of oil in a pan and season with mustard, curry leaves, asafoetida and transfer it into the curd mixture.",
      "Now boil 3 cups of water in a vessel and drop all the vadas in the water.",
      "Switch off the stove.",
      "After one minute remove the vadas and slowly drop in the curd mixture and keep them in the bowl.",
      "Pour the rest of the mixture over the vadas.",
      "Garnish with chopped coriander leaves."
    ],
    "notes": []
  },
  {
    "id": "rice-upma-arisi-upma",
    "title": "Rice Upma, Arisi Upma",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-11-28",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/11/rice-upma-arisi-upma.html",
    "ingredients": [
      "Parboiled rice (washed and for 3 hours) - 2 cups",
      "Toor dhal - 2 tablespoon",
      "Chopped onion - 1 cup",
      "Red chilli (broken to small pieces) - 6 nos",
      "Curry leaves - 12 nos",
      "Channa dhal - 2 tablespoon",
      "Mustard - 1 teaspoon",
      "Urad dhal - 2 teaspoon",
      "Coconut scrapins - 3 cups",
      "Salt to taste",
      "Oil - 1/2 cup"
    ],
    "steps": [
      "Grind rice and dhal to rava consistency (you can use arisi upma mix - available in some indian stores or from India)",
      "Keep aside.",
      "Heat oil in a pan and add mustard along with other seasonings.",
      "When mustard splutters add broken red chilly, cut onion and curry leaves.",
      "Stir well.",
      "When onion becomes transparent add the ground rava mix with salt and stir well",
      "Allow it to cook for 30 minutes in low flame by covering the pan with a lid.",
      "Add 1 cup of boiling water if you want the upma to become soft",
      "Finally add the coconut scrapings, mix well and serve."
    ],
    "notes": []
  },
  {
    "id": "vermicilli-upma",
    "title": "Vermicilli Upma",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-11-28",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/11/vermicilli-upma.html",
    "ingredients": [
      "Roasted vermicilli - 2 cups",
      "Chopped onion - 1.5 cups",
      "Green chillies cut into small pieces - 4 nos",
      "Chopped ginger - 1/2 teaspoon",
      "Mustard - 1 teaspoon",
      "Channa Dhal - 1.5 tablespoon",
      "Asafoetida - 1/2 teaspoon",
      "Oil - 3 tablespoon"
    ],
    "steps": [
      "Heat oil and add the seasonings.",
      "When the mustard starts spluterring add asafoetida.",
      "Then add chopped onion, ginger, curry leaves and cut chillies.",
      "Stir well till the onion becomes glossy.",
      "Now add the vermicilli and roast it till vermicilli becomes golden color.",
      "Meanwhile boil 4 cups of water with required salt.",
      "Add all the cut vegetables to the boiling water.",
      "When the vegetable is cooked, add it with the water to the roasted vermicilli and stir well.",
      "Cook the mixture at a low flame for ten minutes",
      "Garnish with chopped coriander leaves",
      "Add lime juice if desired"
    ],
    "notes": []
  },
  {
    "id": "rava-vegetable-upma",
    "title": "Rava Vegetable Upma",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-11-28",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/11/rava-vegetable-upma.html",
    "ingredients": [
      "Bombay Rava - 2 cups",
      "Chopped onion - 1.5 cups",
      "Green chilly - 4 nos (cut into small pieces)",
      "Chopped ginger - 1 teaspoon",
      "Carrot - 1 big",
      "Green peas - 2 Tablespoons",
      "Potato - 1 big (cut into small pieces)",
      "Curry leaves - 10 nos",
      "Mustard - 1 teaspoon",
      "Urad dhal - 2 teaspoon",
      "Asaefoetida - 1/2 teaspoon",
      "Oil - 3 tablespoon",
      "Salt to taste",
      "Corriander Leaves (chopped) - 3 tablespoons",
      "Lime juice - 1/2 teaspoon (optional)"
    ],
    "steps": [
      "Heat oil and add the seasonings.",
      "When the mustard starts spluterring add asafoetida.",
      "Then add chopped onion, ginger, curry leaves and cut chillies.",
      "Stir well till the onion becomes glossy.",
      "Now add the rava and roast it till rava becomes golden color.",
      "Meanwhile boil 4 cups of water with required salt.",
      "Add all the cut vegetables to the boiling water.",
      "When the vegetable is cooked, add it with the water to the roasted rava and stir well.",
      "Cook the mixture at a low flame for ten minutes",
      "Garnish with chopped coriander leaves",
      "Add lime juice if desired"
    ],
    "notes": []
  },
  {
    "id": "nellikai-pickle-amla-pickle",
    "title": "Nellikai pickle - Amla Pickle",
    "foodGroup": "podis-pickles",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-11-28",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/11/nellikai-pickle-amla-pickle.html",
    "ingredients": [
      "Big Amla or nellikai (cut and scoop the seed out) - 2 cups",
      "Salt - 2 tablespoons",
      "Turmeric - 1/2 tea spoon",
      "Red chilly powder - 4 teaspoons",
      "Asaefoetida - 3/4 teaspoon",
      "Fenugreek powder - 1/4 teaspoon",
      "Mustard - 1 teaspoon",
      "Gingelly oil - 1/2 cup"
    ],
    "steps": [
      "Wash, wipe and cut the amla.",
      "Scoop the seeds out",
      "Heat the oil in a pan and drop in the mustard seeds",
      "When the mustard seeds splutter, add the cut amlas, salt, turmeric powder and stir well",
      "Allow it to cook in low flame while covered with a lid for 15 minutes.",
      "Keep stirring periodically",
      "When amla is cooked soft, add asaefoetida, chilly powder, fenugreek powder and mix well.",
      "Keep the low flame going for 5 minutes and store it in an air tight container."
    ],
    "notes": []
  },
  {
    "id": "natural-baby-food-6-months-banana-powder-porridge",
    "title": "Natural baby food - 6 months + (Banana Powder Porridge)",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Baby & Kids"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-11-28",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/11/natural-food-supplement-for-kids-6.html",
    "ingredients": [
      "3/4 ripened banans - 4 nos (Nendaram kai)",
      "Sugar to taste",
      "Peeled cardamom - 4 nos"
    ],
    "steps": [
      "Peel the bananas and slice into very thin pieces",
      "Dry in the sunlight till all the moisture evaporates well.",
      "If there is no sunlight, keep it in the oven at low temperature until the moisture evaporates",
      "Now powder it in the mixer with sugar and cardamom",
      "Store it in an airtight container",
      "For breakfast, take a table spoon of this powder and boil with half cup of water till it is cooked (nearly about 10 minutes) with low flame",
      "When it is cooked, add quarter cup of milk (if desired)",
      "This is a heavy breakfast for the baby from 6 months +.",
      "You can increase the powder level as the baby grows older.",
      "This is a good supplement with natural vitamins and minerals."
    ],
    "notes": []
  },
  {
    "id": "poha-uppuma",
    "title": "Poha Uppuma",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-11-28",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/11/poha-uppuma.html",
    "ingredients": [
      "Thick variety Poha 2cups",
      "Chopped Onion 1 cup",
      "Ginger(Finely chopped) 3 nos",
      "Oil 3 Tablespoon",
      "Mustard 1 Teaspoon",
      "Uraddhal 1Teaspoon",
      "Tamarind Extract ½ cup",
      "Salt To taste",
      "Turmeric Powder ½ Teaspoon"
    ],
    "steps": [
      "For AromaPowder",
      "Dry roast 3nos of Red chlli ,I Tablespoon of Channadhal with ½ Teaspoon of Asafetida,5leaves of curry leaves.",
      "Powder this and keep aside",
      "Wash Poha and drain the water.",
      "Mix in the Tamarind extract, salt and Turmeric Powder.",
      "Keep aside",
      "Heat 3 tablespoon of oil and add Uraddhal Mustard.",
      "When Mustard seeds start crushing add the cut onion ,chilli and ginger.",
      "Sauté this mixture till onion become glassy.",
      "Add the Tamarind juice mixed Poha and mix well.",
      "Cover this with a lid and keep it on a stove at slow fire for 10 minutes.",
      "Remove this from stove and add ground Aroma powder and mix well.",
      "Garnish with finely chopped coriander leaves before serving."
    ],
    "notes": []
  },
  {
    "id": "natural-baby-food-3-months",
    "title": "Natural baby food -3 months+",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Baby & Kids"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-11-28",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/11/food-spplement-for-kids-3months.html",
    "ingredients": [
      "Ragi 4cups",
      "Saffron ½ Teaspoon",
      "Peeled Almond 15 nos"
    ],
    "steps": [
      "Wash and soak the ragi for 8hours.",
      "Grind with 2 cups of water very fine.",
      "Strain the extract and get the ragi milk ,keep it aside.",
      "Add 2cups of water to the filtered sediment and grind for 15 minutes.",
      "Strain the ground ragi and extract the milk and add it to the previous collection.",
      "Allow it to settle for 4 hours.",
      "After 4 hours you will find transparent water at the top",
      "Slowly drain the water alone in the sink.",
      "Transfer the fine paste seen in the bottom to a thick cloth-1meter length",
      "Hang the cloth in a hook to enable any water content drained completely.",
      "Spread the paste in the cloth and dry in the Sunlight till moisture is completely dried.",
      "In case Sunlight is not available put the paste in a tray and keep it in the oven at minimum heat.",
      "Put the dried Ragi in the mixie with saffron and almond and grind well to avoid small lumps.",
      "Store in a airtight container.",
      "Application:",
      "For Babies 3 months and older.",
      "This can be used as Breakfast",
      "Add 1 Table spoon of Ragi powder with ½ cup of water and boil for 5 minutes.",
      "Keep stirring to avoid lump formation.",
      "Add Sugar and ¼ cup of Milk and feed as Porridge.",
      "If the baby like thin consistency add ¾ cup of little more sugar.",
      "Feed it through feeding bottle.",
      "Increase the Ragi powder as the child grow older."
    ],
    "notes": [
      "HEALTHY SUPPLEMENT FOR KIDS(3MONTHS+)"
    ]
  },
  {
    "id": "vegetable-bonda",
    "title": "Vegetable Bonda",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-09-22",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/09/vegetable-bonda.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnlY8C4H0ObfTFtsrAxuK2-G_-lJPL-NVslwCVqpu3lRRP3QlzU335FCER5Qv_ZQCH-qd-RQptxfKa1xTpi6_7WG1rT4gbs4po7KGmlgJnJNP6dyzjpCmT8PY0EQCv_y5-H9Gazb7DfsM/s1600/veg.Bonda.JPG"
    ],
    "ingredients": [
      "FOR FILLING",
      "A. Beans 20 nos",
      "B. Carrot 1 Big",
      "C. Greenpeas 1 cup",
      "D. Cabbage(shredded) 2cup",
      "E. Potato 2 medium size",
      "F. Greenchili 3 nos",
      "G. Ginger 1”bit",
      "H. Curryleaves 15 nos",
      "I. Onion chpped 2cups",
      "J. Salt Totaste",
      "K. Turmeric powder ½ teasppon",
      "L. Dhania powder 1 teaspoon",
      "M. Chillipowder 1 teaspoon(only if you need spicy)",
      "N. Garam masalapowder 1/2 teaspoon",
      "O. Oil 1table spoon",
      "Item F&g Grind to paste",
      "For dipping",
      "Channa dhal 2 cups",
      "Maida Flour 3/4 cup",
      "Rice flour 1/2 cup",
      "Turmeric powderOr",
      "yellow coloringKesari Powder 1 teaspoon",
      "Asafoedita ½ teaspoon",
      "Geeen chili 2 nos",
      "Ginger Bit 1”",
      "Garlicpod 2 nos",
      "Salt Totaste",
      "Oil For frying",
      "Coriander chopped 1 cup",
      "Item 7,8 &9 Grind together"
    ],
    "steps": [
      "· Cut all the Vegetables to fine pieces",
      "· Steam for 15 minutes",
      "· Heat oil and add cut onions with ground ginger chili paste",
      "· Add curry leaves",
      "· Add steamed vegetables with salt,chillipowder,garam masalapowder and",
      "· Dhaniapowder.",
      "· Saute for 15 minutes at low flame",
      "· Remove from fire and allow it to cool",
      "· Mix well and make lime size balls",
      "· Keep aside",
      "· For Dipping:",
      "· Mix channapowder,Riceflour,maida,salt,chillipaste",
      "· Colour powder should be mixed with enough water to get idly batter consistency",
      "· Add chopped coriander and mix well.",
      "· Heat oil for frying",
      "· Dip Vegetable ball in the batter one by one and fry at a moderate temperature till it becomes golden colour",
      "· Serve with coconut chutney or tomato sauce",
      "Application:",
      "Good for snack and can go with a full meal or for High Tea."
    ],
    "notes": []
  },
  {
    "id": "drumstick-poriyal",
    "title": "Drumstick Poriyal",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-09-06",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/09/drumstick-poriyal.html",
    "ingredients": [
      "3” length Drumstick 15 pcs",
      "Water 3 cups",
      "Turmeric Powder ½ Teaspoon",
      "Salt To taste",
      "Red chilli Powder 1 Teaspoon",
      "Sugar ½ Tea spoon",
      "Finely chopped Onion 2 Table soon",
      "Mustard ½ Teaspoon",
      "Oil 2 Teaspoon",
      "Curry Leaf 10 nos",
      "Milk ½ to 1 cup",
      "Coconut substitute Powder 1 Tablespoon",
      "(See coconut substite powder under Remedies)",
      "13 Urad dhall 1 Teaspoon"
    ],
    "steps": [
      "Boil the waterwith salt,Turmeric Powder,chillipowderand sugar.",
      "Drop in the cut Drumsick and allow it to cook.",
      "When cooked well, Remove from stove.",
      "Heat a pan with the oil",
      "Seas it with mustard,Uraddhall,curryleaves.",
      "Add the cut onion",
      "Saute to glossy texture.",
      "Add cooked drumstick and 1Table spoon of Coconut substitute powder.",
      "Mix well and add Milk.",
      "Allow it to simmer for 3-5 minutes.",
      "Serve hot.",
      "Application",
      "Good as a side dish to all rice varieties.",
      "The gravy is tasteful for curd rice."
    ],
    "notes": []
  },
  {
    "id": "dhokla",
    "title": "Dhokla",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-08-23",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/08/dhokla.html",
    "ingredients": [
      "Bengal gram Dhal/Channa Dhal 1cup",
      "Raw Rice ½ cup",
      "Yogurt 1cup",
      "Ginger ½”Bit",
      "Salt To Taste",
      "Greenchilli 2nos"
    ],
    "steps": [
      "Wash and Soak Dhall and Rice separately for 4 hours.",
      "Grind Rice first and then add channadhall",
      "Grind it to a fine paste",
      "Add yogurt and allow it to ferment for 8 hours.",
      "Add salt,grond ginger and chilli",
      "Add ¾ Teaspoon of cooking soda before steaming.",
      "Mix welland transfer the batter to a greased plate.",
      "Cook for 15 minutes in a iddli cooker.",
      "Cut into desired shapeto pieces.",
      "Season with ½ Teaspoon cumin and curry leaves.",
      "Decorate with coriander chopping and coconut scrapings if desired.",
      "Applicaton:",
      "Nice evening snacks for all.",
      "Nutrious and Filling.",
      "Can be served with other Meals too"
    ],
    "notes": []
  },
  {
    "id": "oil-bath-for-babies",
    "title": "Oil Bath (for babies)",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Baby & Kids"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-08-23",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/08/oil-bath.html",
    "ingredients": [
      "Coconut or Seasame oil 2Table spoon",
      "Pepper 11 nos",
      "Cumin seed 1Tea spoon",
      "Turmeric Powder ½ Teaspoon",
      "Garlic 1 Pod",
      "Beetle Leaf 1"
    ],
    "steps": [
      "· Heat the oil in a pan.",
      "· Drop all the ingredients and allow it to fry for 2 minutes.",
      "· Switch off the stoveand allow the oil to become warm.",
      "· Squeeze the fried ingredients by hand,",
      "· Remove the sediments .",
      "APPLICATION:",
      "A.",
      "Apply the oil from head to toe and Massage well for 10 minutes.",
      "B.",
      "Apply the Bath powder and scrub well.",
      "C.",
      "Rinse well with warm water.",
      "D.",
      "Baby will get relieved from cold."
    ],
    "notes": []
  },
  {
    "id": "onion-vadagam",
    "title": "Onion vadagam",
    "foodGroup": "snacks-savories",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-08-23",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/08/onion-vadagam.html",
    "ingredients": [
      "Red Chilli 2 cup",
      "Cumin seed ½ cup",
      "Mustard seed ½ cup",
      "Garlic 5 Pods",
      "Small onion 6 cups(cut into very small pieces)",
      "Urad Dhal 2 cups",
      "Fenugreek 1 Tea spoon"
    ],
    "steps": [
      "· Soak Fenu greek, urad Dhal for 2 hours.",
      "· Wash well and Grind it well with less water till it becomes puffy",
      "· Grind separately Red chilli with salt to a fine paste.",
      "· Add mustard, cumin seed and Garlic and grind coarsely",
      "· Add Turmeric powder, finely cut onion ,curry leaves and mix well with ground urad dhal paste",
      "· Make a small gooseberry size balls and place on aplastic sheet.",
      "· Dry them in a sunlight till it becomes light weight",
      "· Store them in airtight container",
      "Application:",
      "A.",
      "Heat enough oil and fry the balls as required",
      "B.",
      "Alternatively this can be done in Micro oven,",
      "C.",
      "This will go well with yogurt rice ."
    ],
    "notes": []
  },
  {
    "id": "cabbage-carrot-thuvaran-curry",
    "title": "Cabbage carrot thuvaran / Curry",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-08-03",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/08/cabbage-carrot-thuvaran-curry.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjeKclM02JKoXxnsmgQN30Ccae3rIZOOJl2Y7g-WZSjMMRfqTmZOLctIV43I9nQnTiAdAGJym-CsVPBLaaRoQ0dbTFzphM5IQ6ddmbLA4IVNwcF-QrBvFHqz5_CsD0u0Fk8MZEXx5TLjK0/s1600/DSCF0147.JPG"
    ],
    "ingredients": [
      "Cabbage - 1/4 kg",
      "Carrot - 1 nos",
      "Green peas - 2 tablespoons",
      "Salt to taste",
      "Turmeric powder - 1/2 teaspoon",
      "Red chilly - 3 nos",
      "Mustard - 1 teaspoon",
      "Urad dhal - 1.5 teaspoons",
      "Oil - 1 tablespoon",
      "Curry leaves - 10 leaves",
      "Moong dhal - 1 handful",
      "Coconut scrapings - 3 tablespoon (Substitute coconut powder can be used - see the substitute recipe)"
    ],
    "steps": [
      "Soak moong dhal for 1/2 hour and boil lightly so that the moong dhal pieces stand separately",
      "Heat oil in a pan and roast urad dhal, mustard, red chilly and curry leaves",
      "Then add all the finely cut vegetables with salt and turmeric",
      "Keep the flame low and cover it with a lid",
      "Allow it to simmer for 15 minutes",
      "When the vegetables are cooked, add the boiled coarse dhal",
      "Add coconut scrapings (3 tablespoons) to the vegetables",
      "Stir well and remove from fire"
    ],
    "notes": []
  },
  {
    "id": "corn-flakes-mixture-low-fat-mixture",
    "title": "Corn Flakes Mixture (Low fat mixture)",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-08-03",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/08/corn-flakes-mixture-low-fat-mixture.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiXzeWQy76jY8JF9D6SvrGaru78jMJvfYNSDpdNIasKbyA7-h6F5I-xAMTJe675m0GZ97i58zjAqDxI7FciliOS0K7Y6W2-ImhaMwye7dybHrQuP9NtOHhp8dUwzCqN3ow1simYAeL8U70/s1600/20140706_171310.jpg"
    ],
    "ingredients": [
      "Plain Corn flakes (Kellogg or local brand) - 4 cups",
      "Rice Puffs - 5 cups",
      "Rice or Corn Chex - 4 cups",
      "Raisins - 3 tablespoons",
      "Cashewnuts - 2 tablespoons",
      "Roasted groundnut / peanuts- 3 to 4 tablespoons",
      "Olive oil - 1 tablespoon",
      "Red chilly powder - 2 teaspoons",
      "Salt - 1.5 teaspoons",
      "Asafoetida - 1.5 teaspoons",
      "Curry leaves - 20 leaves"
    ],
    "steps": [
      "Microwave the curry leaves.",
      "Crush and keep it aside",
      "Heat the olive oil.",
      "Add chilly powder, asafoetida, cashewnut and salt.",
      "Switch off the flame and add roasted groundnut and crushed curry leaves",
      "Mix all the corn flakes, chex and rice puffs in the olive oil with the spices.",
      "Stir well so that the spices are evenly mixed",
      "Transfer this mixture to an airtight container"
    ],
    "notes": [
      "Note: This picture has some om podi and tukda biscuits (which are optional for low fat version)"
    ]
  },
  {
    "id": "milk-payasam-paal-payasam",
    "title": "Milk Payasam / Paal Payasam",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-08-03",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/08/milk-payasam-paal-payasam.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhyw5jjaR-HexGtSfr8eYNYi4_nzgmQqz1ijd0S7R9YV7aWRPxEVJ7e7oPRGsb7J7Pqc7EcOVh64RhlXyo474pmdtc3EQxmNMuyOrLmrxM1wejSRm3cVooZn120XiAv-oY0_IBs0aZn09M/s1600/DSCF0142.JPG"
    ],
    "ingredients": [
      "Basmati rice - 2 tablespoons",
      "Milk - 750 ml",
      "Sugar - 1 cup",
      "Sliced Badams / Almonds - 1 tablespoon",
      "Sliced Pista - 1 tablespoon",
      "Saffron - 1/4 teaspoon",
      "Cardamom powder - 1/2 teaspoon",
      "Ghee - 2 teaspoon"
    ],
    "steps": [
      "Wash the rice and cook it with 400 ml of milk in the pressure cooker to make it very soft",
      "Remove it and mash well",
      "Add sugar, saffron and peeled nuts",
      "Allow it to boil for 10 minutes by adding the remaining milk (350 ml)",
      "Remove and add cardamom powder"
    ],
    "notes": []
  },
  {
    "id": "bonda-recipe",
    "title": "Bonda recipe",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-08-03",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/08/bonda-recipe.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg3aEywNdaYpgdy3tTUyXUgNwr7rihf6Wzleyw2TlO8dqccPkwQd_MSvl-BSCd27sG6YS5MLeEpRRtX5ZfpgobbxkXipTXgCLVEzy1tGCuXmrKWNVnkto92RPFerydipgkyGyprn-Or9pw/s1600/DSCF0143.JPG"
    ],
    "ingredients": [
      "Urad dhal - 1 cup",
      "Rava - 2 teaspoons",
      "Green chilly - 1 nos",
      "Ginger - 1/2 inch bit",
      "Pepper - 1 teaspoon",
      "Jeera - 1/2 teaspoon",
      "Salt to taste",
      "Curry leaves - few",
      "Coriander leaves - few",
      "Coconut bits (optional) - 1 tablespoon"
    ],
    "steps": [
      "Soak urad dhal for 2 hours",
      "Wash and grind with ginger and chilly but without adding much water",
      "Grind it to a soft ball consistency",
      "Add salt, pepper and Jeera at the end and grind for another 2 minutes",
      "After removing the batter, add rava, curry and coriander leaves (1 tablespoon coconut bits optional)",
      "Let the rava soak in the urad dhal batter for 15 minutes inside the refrigerator",
      "Heat 1 cup of oil",
      "When the oil is hot, take some batter and roll into small lemon sized balls",
      "Fry the balls in the hot oil till it becomes golden color"
    ],
    "notes": []
  },
  {
    "id": "eriseri",
    "title": "Eriseri",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-08-01",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/08/eriseri.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEim84ZVSvKs1WeK_DD1uE0pfZ3dBwzgwaoiRLhqgXnjeds0abUYHffRNPkGhloFzjTlR7f6pthGZH9Zsi2-etsAxR2pZER0AtpWCOCT9yw-35io9ReXWPJ3ocFAM3K1EdHZQXcP-XN3bw4/s1600/DSCF0174.JPG"
    ],
    "ingredients": [
      "Yam - 1/2 Kg",
      "Pepper- 1 tablespoon",
      "Coconut Scrapings - 3 tablespoons",
      "Green chilly - 1 nos",
      "Curry leaves - 10 nos",
      "Coconut oil - 1 tablespoon",
      "Mustard - 1/2 teaspoon",
      "Urad dhal - 1 teaspoon",
      "Salt to taste",
      "Turmeric powder - 1/2 teaspoon",
      "Ghee - 1/2 teaspoon"
    ],
    "steps": [
      "Peel and cut the yam into 1 inch cubes",
      "Wash and cook in a cooker adding salt and turmeric powder with 1/2 glass of water",
      "Keep a pan with 1/2 teaspoon of ghee and roast the green chilly, pepper and coconut to golden color",
      "Grind the roasted ingredients to a fine paste",
      "Add it to the cooked vegetable",
      "Allow it to simmer for 5 to 7 minutes",
      "After removing from the heat, add curry leaves and fresh coconut oil",
      "Season with the given spices (mustard, urad dhal and curry leaves)"
    ],
    "notes": []
  },
  {
    "id": "instant-vattal-kuzhambu-podi-for-the-vathal-kuzhambu-recipe",
    "title": "Instant Vattal Kuzhambu podi (for the vathal kuzhambu recipe)",
    "foodGroup": "podis-pickles",
    "tags": [
      "Quick & Instant"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-26",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/vattal-kuzhambu-podi-for-vathal.html",
    "ingredients": [
      "Red Chillies - 6 nos",
      "Toor Dhal - 2 teaspoons",
      "Pepper - 1 tablespoon",
      "Coriander Seeds - 1 tablespoon",
      "Jeera - 2 teaspoons",
      "Rice - 1 teaspoon",
      "Urad dhal - 1 teaspoon",
      "Oil - 1/2 teaspoon",
      "Onion cut - 1 handful",
      "Curry Leaves - 1 handful"
    ],
    "steps": [
      "Fry all the ingredients in the given oil to golden color",
      "Grind it to a very fine paste with 1 handful cut onion and 1 handful curry leaves",
      "Use this for the Vathal Kuzhambu recipe"
    ],
    "notes": []
  },
  {
    "id": "wheat-halva-goduma-halva",
    "title": "Wheat Halva (Goduma Halva)",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-24",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/wheat-halva-goduma-halva.html",
    "ingredients": [
      "Chamba wheat - 1 cup",
      "Sugar - 2.5 cups",
      "Ghee - 2 cups",
      "Saffron - 2 pinches",
      "Almonds - 7 nos"
    ],
    "steps": [
      "Wash and soak chemba wheat overnight",
      "Next day after soaking, put 1/2 cup of water and grind the wheat.",
      "Extract the milk and strain it.",
      "Take this extract 4 times by using 1 cup of water each time (Total is 4.5 cups of wheat milk)",
      "Cover and keep it aside",
      "Allow this mixture to ferment for another 12 hours",
      "The wheat flour sediments/settles down at the bottom.",
      "Strain the top layer of the water alone and boil in a pan",
      "Allow it to simmer.",
      "Now add the sugar and make it to a single thread consistency",
      "Lower the flame.",
      "Now add the wheat milk sediment and stir quickly to avoid lumps",
      "Now keep stirring at a medium temperature for 30 minutes",
      "When the wheat milk is cooked to a glossy and thick consistency, add 1/2 cup of ghee and keep stirring",
      "Now add 1/2 teaspoon of halva coloring (optional) and stir",
      "Keep adding the remainder ghee in 1/2 cup measurements every 10 minutes.",
      "Keep stirring through the process of adding ghee (Total time of halva preperation is 1.5 hours)",
      "Now add saffron, almond scrapings and stir",
      "Remove from fire and transfer to a vessel",
      "If the halva is cooked to the correct consistency, 1 cup ghee will float on top of halva"
    ],
    "notes": []
  },
  {
    "id": "paruppu-podi",
    "title": "Paruppu podi",
    "foodGroup": "podis-pickles",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-24",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/paruppu-podi.html",
    "ingredients": [
      "Channa dhal - 1 tablespoon",
      "Moong dhal - 1 tablespoon",
      "Urad dhal - 1/2 tablespoon",
      "Toor dhal - 1 tablespoon",
      "Red chilly - 10 nos",
      "Asafoetida - 1 teaspoon",
      "Garlic pods with the skin (optional) - 4 nos",
      "Salt to taste"
    ],
    "steps": [
      "Dry roast all the dhal ingredients separately and keep aside",
      "Roast red chilly and switch off the fire",
      "Add the garlic,asafoetida and salt to the pan which has the red chilly",
      "Now grind red chilly, salt, asafoetida finely.",
      "Then add all the dhals and grind to a fine powder",
      "Before removing from the mixer, add garlic pods and grind for only 1 minute",
      "Mix thoroughly and transfer to an air tight container"
    ],
    "notes": []
  },
  {
    "id": "ellu-molagapodi-sesame-gingelly-seeds",
    "title": "Ellu Molagapodi (Sesame / Gingelly seeds)",
    "foodGroup": "podis-pickles",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-24",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/ellu-molagapodi-sesame-gingelly-seeds.html",
    "ingredients": [
      "Red chillies - 12 nos",
      "Sesame / Ellu - 3/4 cup",
      "Urad dhal - 1 tablespoon",
      "Jaggery (optional) - 1/4 teaspoon",
      "Oil - 1/2 teaspoon",
      "Salt to taste"
    ],
    "steps": [
      "Dry roast sesame seeds/Ellu in a pan and keep aside",
      "Add oil to the pan and roast the red chillies to brown color and remove the chillies",
      "Add urad dhal to pan and roast to golden brown",
      "Now grind red chillies and salt together finely.",
      "Add sesame seeds, urad dhal and jaggery to grind coarsely",
      "Mix thoroughly and transfer to an air tight container"
    ],
    "notes": []
  },
  {
    "id": "vegetable-pickle",
    "title": "Vegetable pickle",
    "foodGroup": "podis-pickles",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-24",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/vegetable-pickle.html",
    "ingredients": [
      "Carrot - 1 nos",
      "Beans - 4 nos",
      "Bittergourd - 1 nos",
      "Small brinjal - 1 nos",
      "Drumstick - 1/2 nos",
      "Mango - 1/2 nos",
      "Cluster beans (Kothavarangai) - 5 nos",
      "Lime - 1 nos",
      "Lemon juice - 1/2 cup",
      "Salt to taste",
      "Chilly powder - 2 tablespoons",
      "Asafoetida - 3/4 teaspoon",
      "Mustard seeds - 1 teaspoon",
      "Fenugreek powder - 1/2 teaspoon",
      "Vinegar - 1 tablespoon",
      "Turmeric powder - 1 teaspoon",
      "Garlic (optional) - 10 pods",
      "Oil - 4 tablespoons"
    ],
    "steps": [
      "Wash, wipe(has to be dry) and Cut all vegetable ingredients into 1/2 inch pieces",
      "Now heat the oil and season with mustard seeds, fenugreek powder and asafoetida and add to the vegetables.",
      "Stir well",
      "Add all of the remaining dry powder spices to the vegetables",
      "Now add vinegar, lemon juice and salt to the mixture",
      "Mix well uniformly and transfer to a dry glass container or ceramic jar",
      "Cover it with a thin muslin cloth",
      "Stir well daily from the bottom and use it after two to three days",
      "This can be refrigerated for 1 to 2 months (avoid using wet spoons to prevent fungus formation)"
    ],
    "notes": []
  },
  {
    "id": "curd-rice",
    "title": "Curd Rice",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-24",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/curd-rice.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEie895xpOWeeUizBacbEmDP55Ho2utE367H5l2miqDdByo_cqRs_NhCTXurd_YZqbHeuB38KT6eP4nl-WDCZge_Rzl7jVXlEbWns6PbxvtmEb8l5AKfTRyUBCKKsCuSTGjGjh4DEPdmCps/s1600/DSCF0117.JPG"
    ],
    "ingredients": [
      "Rice - 1 cup cooked in 4 cups of water",
      "Milk - 1 cup",
      "Curd / Yogurt - 2 cups",
      "Green chilly - 2 nos",
      "Salt to taste",
      "Ginger - 2 inches piece",
      "Mustard - 1.5 teaspoons",
      "Asafoetida - 0.5 teaspoons",
      "Curry leaves - 3 teaspoons",
      "Oil - 1 teaspoon",
      "Chopped Cucumber and coriander for decoration",
      "Raisin - 1 tablespoon"
    ],
    "steps": [
      "Cook the rice in 4 cups of water and mash with a ladle",
      "Add salt, milk, curd to the rice",
      "Heat oil and season with mustard, asafoetida, green chillies, ginger and curry leaves and transfer to the mixed rice",
      "Mix thoroughly",
      "To enhance taste, you can add 2 fried more-molagai's",
      "Garnish with coriander and cucumber (carrot scrapings can also be used instead of cucumber)"
    ],
    "notes": []
  },
  {
    "id": "potato-puttu",
    "title": "Potato Puttu",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-24",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/potato-puttu.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgOtoirGVN0B86EMEwhx_HRnC_MGyM6UU6i07Lq4p53X0whUZNsiQ4ocEZD8_9bPjbaz8uoZNtBdlFmLoFa36MH0eUb01Zy01wuqN52kXnh9g8pVZlvVnBaFuzbyAeMwC-L0Yd1QF8hcpo/s1600/DSCF0114.JPG"
    ],
    "ingredients": [
      "Potato - 1/4 kg",
      "Green chilly - 2 nos",
      "Finely chopped onion - 3 tablespoons",
      "Ginger finely cut - 1 teaspoon",
      "Coconut scrapings - 3 tablespoons",
      "Curry leaves - 7 nos",
      "Mustard - 1 teaspoon",
      "Urad dhal - 2 teaspoon",
      "Oil - 2 teaspoons",
      "Salt to taste"
    ],
    "steps": [
      "Boil potatoes and peel the skins",
      "Mash the potatoes and add coconut scrapings, salt and mix well",
      "Heat oil and season with mustard, urad dhal and curry leaves",
      "Add onion, chilly, ginger and sautee till onion becomes glossy",
      "Add the mashed potato to the onion pan and mix uniformly",
      "Remove from fire"
    ],
    "notes": []
  },
  {
    "id": "sundal-green-gram-sundal",
    "title": "Sundal (Green gram sundal)",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-22",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/sundal-green-gram-sundal.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEio-yzSJs_daoqLGfc_A7DzOoGAk6HkraihvBrDpeSbK3Ov7HO37sMC65ckQWHm4lzM9GPz_3PwyGpYId5eYh1Wom0BtSdDSCUY24PlTes2lFyirB4J6ll2-kVfKNqjsCrI_ERMaHt68zc/s1600/DSCF0107.JPG"
    ],
    "ingredients": [
      "Whole green gram - 1 cup",
      "Salt to taste",
      "Coconut scraping - 1 tablespoon",
      "Finely cut green chilly - 1 nos",
      "Red chillies - 2 nos",
      "Ginger paste - 1/2 teaspoon",
      "Curry leaves - 5 nos",
      "Urad dhal - 1 teaspoon",
      "Mustard seeds - 1/2 teaspoon"
    ],
    "steps": [
      "Wash and soak green gram overnight",
      "Drain the water and place the green gram in a covered vessel",
      "It will start sprouting by evening",
      "Steam the green gram with salt and turmeric powder in a pressure cooker with weight for 2 whistles only",
      "Now heat oil and season with ginger paste, green chilly, red chilly, urad dhal and mustard seeds",
      "Add curry leaves and the boiled sprouted grain",
      "Stir it slowly for 2 minutes and switch off the flame",
      "Add coconut scraping, mix well and serve",
      "Optionally 1 teaspoon of lemon juice can be added"
    ],
    "notes": []
  },
  {
    "id": "sundai-curry-made-from-left-over-sambar-avial",
    "title": "Sundai curry (Made from left over sambar & avial)",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-22",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/sundai-curry-made-from-left-over-sambar.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEii1adrabNnNOyPgXoHfJtaP8CD6WmC4p3m9g8Bb_wF9XTHJoLZXa16nPYt9vw_DhbSLn7VK3_ukdEqHNAfMzyiA0p_ERrwiqJvUWVqWeuXREYlgCqWX78VR1GxJhsZ15kjntij-2YUJtE/s1600/IMG_0679.JPG"
    ],
    "ingredients": [
      "Left over Sambar",
      "Left over Avial",
      "Oil - 1 tablespoon",
      "Curry leaves - 10 nos"
    ],
    "steps": [
      "Heat 1 tablespoon of oil in the pan and 10 nos of curry leaves",
      "Mix sambar and avial together in the pan",
      "Allow it to simmer till it becomes thick (15 to 20 minutes)",
      "Do NOT MASH THE vegetables while stirring"
    ],
    "notes": [
      "NOTE: You can use the microwave but make sure to close it to avoid spluttering"
    ]
  },
  {
    "id": "tomato-rice",
    "title": "Tomato Rice",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-22",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/tomato-rice.html",
    "ingredients": [
      "Rice - 1.5 cups",
      "Tomato - 6 nos",
      "Big onion - 1 nos",
      "Ginger paste - 2 teaspoons",
      "Garlic paste - 1 teaspoon",
      "Split green chillies - 3 nos",
      "Coriander powder - 2 teaspoons",
      "Chilly powder - 2 teaspoons",
      "Garam masala powder - 1/2 teaspoon",
      "Ghee - 1 tablespoon",
      "Oil - 1 tablespoon",
      "Salt to taste",
      "Cashews and raisins - optional 2 tablespoons",
      "Chopped coriander leaves - 1/4 cup"
    ],
    "steps": [
      "Wash and pressure cook the rice in 2.5 cups of water",
      "Heat a pan and roast cashewnut and raisin in ghee.",
      "Keep it aside",
      "In the same pan, add little oil, ginger paste and garlic paste and fry for 3 minutes",
      "Add onions and sautee till it becomes glossy",
      "Now put garam masala powder, tomatoes, salt, turmeric powder and keep stirring till the tomatoes get cooked",
      "Now add chilli powder, coriander powder and sautee for 5 minutes",
      "Switch off the flame and add the cooked rice, cashew and raisins and mix uniformly",
      "Garnish with coriander leaves"
    ],
    "notes": []
  },
  {
    "id": "bisibela-bath",
    "title": "Bisibela bath",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-22",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/bisibela-bath.html",
    "ingredients": [
      "Rice - 1.5 cups",
      "Toor Dhal - 1 cup",
      "Turmeric powder - 1 Teaspoon",
      "Small onion - 2 handfuls (Alternate - use big onion cut into 8 pieces - 1 nos)",
      "Carrot - 1 nos",
      "Green peas - 1 handful",
      "Beans - 5 nos (optional)",
      "Cinnamon - 1 inch piece",
      "Cloves - 4 nos",
      "Cardamom - 2 nos",
      "Ghee - 2 tablespoons",
      "Oil - 2 tablespoons",
      "Coconut scraping - 3 tablespoons",
      "Red chilly - 10 nos",
      "Coriander seeds - 1 heap tablespoon",
      "Channa dhal - 1 heap tablespoon",
      "Curry leaves - few nos",
      "Fenugreek - 1/2 teaspoon",
      "Salt to taste",
      "Tamarind - 1 lime size",
      "Jaggery - 1.5 teaspoons (optional)"
    ],
    "steps": [
      "Wash rice and dhal together",
      "Pressure cook (with weights) with turmeric powder in 8 cups of water (do not add salt)",
      "Fry the cinnamon, cloves and cardamon with a bit of ghee.",
      "In the same pan roast channa dhal, red chilly, coriander seeds and fenugreek to golden color.Add coconut scrapings to the fried spices till it becomes golden brown in a low flame",
      "Then let it cool and powder the ingredients from the pan smoothly",
      "Extract the tamarind juice from the lime sized ball in 5 cups of water and allow it to boil with salt and jaggery in a big vessel",
      "Sautee the onions with little oil",
      "When the tamarind water is boiling, add sauteed onions, carrot, peas and the optional beans",
      "If you prefer more spice, add 1 teaspoon of plain chilly powder to the boiling tamarind water",
      "After the vegetables boil, add the ground powder and allow it to simmer for 5 to 10 minutes",
      "Now add the cooked rice and dhal to this mixture",
      "Stir well to avoid lumps and allow it to simmer for 5 minutes",
      "Heat the remaining oil and ghee together and roast cashewnuts",
      "Add the cashewnuts to the bisibela bath and garnish with coriander leaves"
    ],
    "notes": []
  },
  {
    "id": "podalanga-snakegourd-poriyal-thovaram",
    "title": "Podalanga (Snakegourd) Poriyal / Thovaram",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Diabetic-Friendly"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-22",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/podalanga-snakegourd-poriyal-thovaram.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh3ep0CccG0FbONK_W_jnCQC4bxV0luzbdXeBJ2DF6OEUvRUiHKumnOVO2umx86ZpEKijOISPq2XpXEzZa-hF-ssmoLBbQi-X2xmEvyju_ouo3mw3klDJFFTh4RZ_K-gYAT6hn0V_AVlHg/s1600/DSCF0105.JPG"
    ],
    "ingredients": [
      "Snakegourd - 1/2 kg",
      "Moong dhal - 2 Tablespoons",
      "Salt to taste",
      "Turmeric powder - 1/2 teaspoon",
      "Urad dhal - 2 teaspoons",
      "Mustard - 1 teaspoon",
      "Red chilly - 4 nos",
      "Cut onion - 1 tablespoon",
      "Coconut substitute powder or Coconut scrapings - 3 tablespoons",
      "Oil - 2 teaspoon"
    ],
    "steps": [
      "Soak moong dhal for 2 hours",
      "Wash and cut snakegourd into small pieces",
      "Heat 2 teaspoons of oil and season with urad dhal, mustard and opened red chilly",
      "Add the cut onions and sautee for 5 minutes",
      "Add snakegourd and moong dhal together in the pan without water",
      "Add salt and turmeric powder",
      "Stir and cover with a lid on low flame till the vegetables and dhal are cooked",
      "Now add the diabetic powder and roast for another 5 minutes",
      "Remove from fire and garnish with curry leaves"
    ],
    "notes": []
  },
  {
    "id": "urundai-kozhumbu",
    "title": "Urundai Kozhumbu",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-22",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/urundai-kozhumbu.html",
    "ingredients": [
      "For the urundai:",
      "Toor dhal - 1.5 cups",
      "Channa dhal - 1 handful",
      "Green chillies - 2 nos",
      "Ginger -1 inch piece",
      "Cut onions - 1 cup",
      "Coriander leaves chopped - 1 tablespoon",
      "For the gravy:",
      "Coconut scrapings - 3 tablespoons",
      "Red chilly powder - 2 tablespoons",
      "Coriander seeds - 1 tablespoon",
      "Jeera - 1.5 teaspoon",
      "Curry leaves - 10 leaves",
      "Oil - 1 teaspoon",
      "Urad dhal - 2 teaspoons",
      "Mustard seeds - 1 teaspoon",
      "Asafoetida - 1/2 teaspoon",
      "Tamarind - 1 big lime size",
      "Jaggery - 1/2 teaspoon (optional)",
      "Turmeric powder - 1 teaspoon",
      "Salt to taste"
    ],
    "steps": [
      "Extract tamarind juice by using 6 cups of water",
      "Grind chilli powder, coriander seeds, jeera, jaggery and coconut scrapings to a very fine paste",
      "Add this ground mixture to the tamarind extract and allow it to boil using medium flame for 20 minutes",
      "Remove it and season with mustard, urad dhal, asafoetida and curry leaves using 1 teaspoon of oil",
      "For the urundai:",
      "Soak both the dhals for 2 hours",
      "Wash and grind with ginger, chilly and salt and grind coarsely adding water to rava consistency",
      "Remove it, add chopped coriander and chopped onions",
      "Mix well and make it into lime size balls",
      "Steam the balls in an idly cooker without the weight for 10 to 15 minutes",
      "Remove it and add it to the prepared gravy",
      "Mix well and serve"
    ],
    "notes": [
      "NOTE: 2 tablespoons of coconut scraping can also be added for urundai (optional)"
    ]
  },
  {
    "id": "mango-rice",
    "title": "Mango Rice",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/mango-rice.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgWUK9vkE7GvxDQUisufBUBHzaehkPE80Cd_4ouW1oYkGvVtwUbhjH0M193Fp7CT9BJARLIzVsPMjYpPeyNgGfwXl7ic1LPj8NzKMJI7tHHd-mWK3qpQkpvA2Gw7dBnbP3Ij1PSdCliXiQ/s1600/DSCF0122.JPG"
    ],
    "ingredients": [
      "Raw Rice - 1 cup",
      "Water - 2 cups",
      "Mango - 1 nos",
      "Turmeric powder - 1 spoon",
      "Channa dhal - 1 tablespoon",
      "Mustard - 1 teaspoon",
      "Asafoetida - 1/2 teaspoon",
      "Gingelly oil - 3 tablespoons",
      "Red Chillies - 4 nos",
      "Green chilly - 6 nos",
      "Curry leaves - 10 leaves",
      "Salt to taste"
    ],
    "steps": [
      "Cook the rice with 2 cups of water (Rice should not be mashed or soggy)",
      "Peel the mango skin and scrape it",
      "Heat oil and season it with mustard, channa dhal, asafoetida and red chilly",
      "Grind six green chillies, 1/2 teaspoon of mustard seeds and two tablespoons of mango scrapings coarsely and add it to the pan.",
      "In the same pan place the remaining mango scrapings with salt and turmeric powder and sautee it for 5 minutes",
      "Mix the rice with the sauteed mango scrapings mixture and stir well",
      "A pinch of sugar can be added (optionally) for taste",
      "Add coriander leaves for decoration"
    ],
    "notes": []
  },
  {
    "id": "adult-cough-medicine",
    "title": "Adult Cough medicine",
    "foodGroup": "remedies-wellness",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/cough-medicine.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhNu6LhscvqOAJtxuU_pS3A3q-AWSX9cSyJaZyLXJzM1Dp2y720xc70q8xviW1sCD8gQoslh_0IOhNAwHtVpr68SNItvrQlK0D3h6dbK2AjlPKiF0k8cCCQ3ZPRtiGvpSCbetVWbinW-YU/s1600/DSCF0103.JPG"
    ],
    "ingredients": [
      "Black pepper - 1 tablespoon",
      "Jeera - 1 tablespoon",
      "Dry ginger powder - 1 tablespoon",
      "Omam (Ajvain) - 2 teaspoons",
      "Honey - 1.5 cup",
      "Raisin - 2 teaspoons",
      "Almond - 1 tablespoon",
      "Ghee - 1/2 cup"
    ],
    "steps": [
      "Grind all ingredients together except HONEY to a fine powder",
      "Heat honey and pour the powder in the honey",
      "Stir well till it is like a jam",
      "Add half cup of ghee intermittently",
      "Cook till it does not stick to the sides of the pan (jam consistency)",
      "DO NOT DRINK WATER for 1 hour after taking this medicine"
    ],
    "notes": []
  },
  {
    "id": "kuzhi-paniyaram",
    "title": "Kuzhi Paniyaram",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/kuzhi-paniyaram.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi-fTxhrzvbrvk9w17USqjyRz5OzFSaMwoCuNjbLCncVtN38ChC9bOPAQu9veOocc_Cdf-rmTKJRZu7f_oP7q3YMc2GiJACvLSZdKHNRuA4XWc-3yRbWaQS8TGjUgavyK90GpRg_zJ5cvk/s1600/DSCF0308.JPG"
    ],
    "ingredients": [
      "Parboiled rice - 2 Cups",
      "Raw Rice - 2 cups",
      "Urad dhal - 2 tablespoons",
      "Fenugreek - 1 teaspoon",
      "Salt to taste",
      "Onions finely cut - 1 cup",
      "Green chillies finely cut - 2 nos",
      "Coriander leaves finely chopped- 1/4 cup",
      "Channa dhal - 2 teaspoons",
      "Mustard seeds - 1 teaspoon",
      "Pepper - 1 teaspoon",
      "Jeera - 1 teaspoon",
      "Oil - 2 teaspoon"
    ],
    "steps": [
      "Soak all ingredients (without salt) together for 2 to 3 hours",
      "Wash well before grinding and grind it to a very fine consistency",
      "Remove the batter to a vessel",
      "Wash the grinder with one cup of water and heat this water to a conjee consistency",
      "Cool it and add it to the ground batter with salt (This congee makes the dish very soft)",
      "Allow it to ferment for 8 hours",
      "Heat oil and add the channa dhal, mustard till it is roasted",
      "Then add the onion, chillies and sautee for 5 minutes",
      "Add this to the mavu (fermented dough) along with pepper, jeera and coriander leaves",
      "Now mix well",
      "Heat the kuzhi paniyaram pan and pour a ladle of the batter to each pit (kuzhi)",
      "Cover with the lid and let one side cook till it becomes golden color",
      "Now rotate the paniyaram to the other side and let it become golden brown color"
    ],
    "notes": []
  },
  {
    "id": "ragi-dosa",
    "title": "Ragi Dosa",
    "foodGroup": "tiffin-breakfast",
    "tags": [
      "Diabetic-Friendly"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/ragi-dosa.html",
    "ingredients": [
      "Ragi flour (Indian stores) - 3 cups",
      "Raw rice - 1 cup",
      "Urad dhal (either black or white) - 3/4 cup",
      "Salt to taste",
      "Fenugreek - 2 teaspoon"
    ],
    "steps": [
      "Soak dhal, rice and fenugreek together for 4 hours",
      "Grind it to a very fine paste like idly batter consistency",
      "Add ragi flour, salt and mix thoroughly avoiding any lump formation to idly batter consistency",
      "Allow it to ferment for 6 to 8 hours",
      "Make the dosas thick and spongy"
    ],
    "notes": []
  },
  {
    "id": "black-urad-dhal-dosa-muzhu-ulundu-dosai",
    "title": "Black urad dhal dosa / Muzhu ulundu dosai",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/black-urad-dhal-dosa-muzhu-ulundu-dosai.html",
    "ingredients": [
      "Raw or parboiled rice - 4 cups",
      "Full black urad dhal - 1 cup",
      "Fenugreek - 2 teaspoon",
      "Salt to taste"
    ],
    "steps": [
      "Soak all ingredients except the salt for 4 hours",
      "Wash and grind it together to a very fine paste (idly batter consistency)",
      "Add salt and mix well",
      "Allow it to ferment for 8 hours",
      "Now you can make thick dosas without oil (spongy texture)"
    ],
    "notes": []
  },
  {
    "id": "tomato-and-onion-chutney",
    "title": "Tomato and onion chutney",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/tomato-and-onion-chutney.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgMKEm0DCUP4s-EkC39xa9wl5cJjSSQLysgmd4tlRG-udMwXYzHQbXJjg13xbA2ICGtsh91Fs3hyphenhyphentoUl75I3GkLq0jIq9Gv3sOtloGqJquLogOxV_4RWf6WzRg1URu1dOFtF1oWmSBmYMk/s1600/DSCF0113.JPG"
    ],
    "ingredients": [
      "Red chillies - 12 nos",
      "Tamarind - 1 teaspoon",
      "Tomato - 1 big",
      "Small onion - 2 handful (If small is not available, use cut onions 1 heap cup)",
      "Salt to taste"
    ],
    "steps": [
      "Grind red chillies, salt and tamarind to a fine paste with tomato",
      "Then add onion and grind coarsely",
      "Then heat half cup of oil in a pan and season with mustard and urad dhal",
      "Add this chutney to that seasoning and allow it to cook till the raw smell of onion is gone",
      "This is a good combination for ragi dosa and full black urad dhal dosa"
    ],
    "notes": []
  },
  {
    "id": "ellu-chutney-sesame-gingelly-seeds",
    "title": "Ellu Chutney (Sesame / Gingelly seeds)",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/ellu-chutney-sesame-gingelly-seeds.html",
    "ingredients": [
      "Red chillies - 10 to 12 nos",
      "Tamarind - 1 lemon size ball",
      "Jaggery - 1/2 teaspoon optional",
      "Salt to taste",
      "Ellu or gingelly seeds - 3/4 cup",
      "Urad dhal - 1 tablespoon",
      "Gingelly oil - 1 teaspoon"
    ],
    "steps": [
      "Heat a pan and dry roast the gingelly seeds or ellu",
      "When it splutters, remove it from fire",
      "Heat oil and roast the red chilly",
      "Add urad dhal and roast till golden color",
      "Now first grind red chilli, tamarind, salt to a very fine paste with optional jaggery",
      "Add sesame seeds or ellu and urad dhal to the fine paste from the previous step.",
      "Grind this coarsely with minimum water",
      "Chutney is ready to eat with urad dhal rice (recipe included)"
    ],
    "notes": []
  },
  {
    "id": "instant-kurma-mix-without-coconut",
    "title": "Instant Kurma Mix without coconut",
    "foodGroup": "podis-pickles",
    "tags": [
      "Diabetic-Friendly",
      "Quick & Instant"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/instant-kurma-mix-without-coconut.html",
    "ingredients": [
      "Poppy seeds (Kasa kasa) - 1 teacup",
      "Almonds - 1/2 cup",
      "Fried gram (pottukadali) - 1 cup"
    ],
    "steps": [
      "Heat a pan and roast the poppy seeds for 2 minutes (don't allow it to change color)",
      "Now, grind with almonds and fried gram",
      "Mix well and deep freeze",
      "When you make Kurma, sautee the vegetables with onions, add ginger garlic paste, garam masala and this mix.",
      "Boil the kurma with water for 15 minutes"
    ],
    "notes": []
  },
  {
    "id": "instant-sambar-powder",
    "title": "Instant sambar powder",
    "foodGroup": "podis-pickles",
    "tags": [
      "Quick & Instant"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/instant-sambar-powder.html",
    "ingredients": [
      "Red chillies - 12 to 15 nos",
      "Channa dhal - 2 tablespoon",
      "Coriander seeds - 2.5 tablespoons",
      "Fenugreek - 1/2 teaspoon"
    ],
    "steps": [
      "Dry roast channa dhal for 3 minutes",
      "Add coriander seeds, red chilly and fenugreek and dry roast to golden color",
      "Powder the above ingredients and use it as sambar powder"
    ],
    "notes": []
  },
  {
    "id": "brinjal-eggplant-and-drumstick-sambar",
    "title": "Brinjal (eggplant) and Drumstick sambar",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/brinjal-eggplant-and-drumstick-sambar.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjE4ctxkcZdrlaxdBlSh1-XefRVCnpnrdfB2gYLgdg-CDFnP7ULRaqOhN2raP6V7LpFcoqTjU2ELVToXJudTMoRKmYpB-W3TrBEpr9FvxIjkYUqFQL9Ow65jB12-xC2l1lrnqHBMg836AM/s1600/IMG_0665.JPG"
    ],
    "ingredients": [
      "Toor dhal - 1 cup",
      "Turmeric powder - 1/2 teaspoon",
      "Tamarind - 1 lime size",
      "Drumstick - 2 nos",
      "Small Brinjal - 6 nos",
      "Green chilly - 4 nos",
      "Sambar powder - 2 heap tablespoons (depending on the powder)",
      "Jaggery - 1/2 teaspoon (optional)",
      "Coriander leaves chopped - 1/4 cup",
      "Curry leaves for seasoning",
      "Urad dhal - 1.5 teaspoons for seasoning",
      "Mustard - 1 teaspoon for seasoning",
      "Asafoetida - 1/2 teaspoon",
      "Salt to taste"
    ],
    "steps": [
      "Wash and pressure cook the toor dhal with 3 cups of water without salt for 15 minutes",
      "Keep aside and extract the tamarind juice using 5 cups of water",
      "Boil the tamarind juice in a vessel",
      "When it starts boiling, add the vegetables with salt to taste and optional jaggery",
      "When the vegetables are cooked, mash the cooked dhal and add it to the tamarind gravy",
      "Add sambar powder and simmer it for 10 minutes",
      "Keep stirring to avoid lump formation and heat it for another 10 minutes",
      "Season it with urad dhal, mustard and curry leaves",
      "After removing from fire, add chopped coriander leaves"
    ],
    "notes": []
  },
  {
    "id": "avial-vegetable-mix-coconut-curry",
    "title": "Avial (Vegetable mix coconut curry)",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/avial-vegetable-mix-cococnut-curry.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjQOJZ-LJAw7JWY5LnAbnyLfmFtarVNDZ5hkk5iCNCfs7Plm0WhoK3QSRNo-Nh8G-6933Jk5PLT1WLFKhlbf3z8Mg1HotFJklJrHJnFH5RQ3MKvOZYcXXl87U5FxD3z1T4kb-HoxU6n9Y4/s1600/DSCF0101.JPG"
    ],
    "ingredients": [
      "Carrot - 1 big",
      "Drumstick - 1",
      "White pumpkin (white pushanikai) - 1/4 kg",
      "Beans - 15 nos",
      "Snow peas or Avarakkai - 15 nos",
      "Small brinjal - 4 or 5 nos",
      "Mango - 1/2 nos",
      "Coconut scraping - 1 cup",
      "Green thai chilly - 7 nos",
      "Jeera - 1 heap teaspoon",
      "Cut onion - 1 teaspoon",
      "Sour curd (yogurt) - 1/2 cup",
      "Coconut oil - 2 tablespoons",
      "For seasoning Mustard - 1 teaspoon, urad dhal - 1 teaspoon, curry leaves - 15 leaves",
      "Potato or sweet potato - 1 nos (optional)",
      "Yam - 1/4 kg",
      "Cluster beans (Kothavarangai) or string beans (Karamani) - 15 nos (optional)",
      "Raw Banana - 1 nos",
      "Salt to taste"
    ],
    "steps": [
      "Wash and cut all the vegetables to 2.5 to 3 inches in length",
      "Boil 3 cups of water in a vessel and add drumstick, beans, carrot, yam, potato,snowpeas/avarakkai with half teaspoon of turmeric powder and salt",
      "Cover the vessel to boil the vegetables",
      "When it is half cooked, add mango, raw banana, white pumpkin as these vegetables boil cookly",
      "Stir and cook using low flame",
      "Meanwhile grind coconut, green chilly, jeera and onion coarsely",
      "When all the vegetables are cooked uniformly, add the ground mixture to the vegetables",
      "Add curd, coconut oil and curry leaves",
      "Mix well and allow to simmer for 5 minutes",
      "Season the avial with urad dhal and mustard seeds",
      "CAUTION: Do not overcook the vegetables and do not over stir the mixture to avoid breakage"
    ],
    "notes": [
      "Note: You can use whatever is available from the list above for your avial. Good to have at least 4 to 6 vegetables from the list above."
    ]
  },
  {
    "id": "pavakkai-poriyal-bittergourd-poriyal",
    "title": "Pavakkai poriyal (Bittergourd poriyal)",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Diabetic-Friendly"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/pavakkai-poriyal-bittergourd-poriyal.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg62LjLPVZGzxngdu8ajFXv8MoEchTjqUtEkP7bvsV3ITz2YzeTpoqRsY0u02liabWExAYqC5rgJNnoKrn2XtKks4jf0JqpMzBtjWTha9WV6hVEIiVH7WsofVmDAXAuGk1sW7aiIgkBFT0/s1600/DSCF0307.JPG"
    ],
    "ingredients": [
      "Bittergourd - 1/4 kg",
      "Tamarind - 1 small lime size (tamarind extract - 2 tablespoons)",
      "Red Chilly powder - 1.5 teaspoons",
      "Turmeric powder - 1/2 teaspoons",
      "Salt to taste",
      "Jaggery (optional) - 1 teaspoon or according to individual taste",
      "Cut onion - 3 tablespoons",
      "Oil - 2 tablespoon",
      "Mustard - 3/4 teaspoon",
      "Urad dhal - 1.5 teaspoons",
      "Curry leaves - 7 leaves"
    ],
    "steps": [
      "Wash and cut the bittergourd",
      "Drain the water completeley and mix with tamarind, turmeric, jaggery (optional), salt and chilly powder together",
      "Pressure cook for 2 whistles and remove the excess water (to avoid bitterness)",
      "Heat a pan and season with oil, mustard, urad dhal and curry leaf",
      "Add onion to the pan till it becomes glossy",
      "Now add the bittergourd (cooked) to the pan and sautee for 10 minutes using low flame",
      "(optional) Add the coconut powder substitute for diabetics (Recipe is in the blog)",
      "Instead of the coconut substitute poweder, you can use the following:",
      "Grind 4 tablespoons coconut and 1 teaspoon jeera, 2 pods of garlic coarsely and add to the cooked bittergourd in the pan",
      "Roast it for 5 more minutes using low flame"
    ],
    "notes": []
  },
  {
    "id": "badam-halva-almond",
    "title": "Badam Halva (Almond)",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-21",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/badam-halva-almond.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgcyb8V7TY17M2ce9Q1U7p1Ta7ME90csbaUnHfofsDEEf2ce1MkJJKLebOF7MLLjWQJ4_yxLvmMMoCRoDjFG9np3t4MUkDumlvnsvJE5gAKfiICn2rHrRKURZTaslJzXnh9LOik0ZVDWoE/s1600/Badam+halwa.JPG"
    ],
    "ingredients": [
      "Soaked and Peeled Badam (almond) - 1 cup",
      "Sugar - 1.5 cups",
      "Ghee - 1/2 cup",
      "Saffron - a pinch",
      "Milk - 1/2 cup (can be skim too)"
    ],
    "steps": [
      "Grind badam with millk coarsely and transfer it to a pan",
      "Add sugar, stir and heat for 10 to 15 minutes",
      "After that check whether you get the sticky consistency (double thread consistency between the fingers)",
      "Then lower the flame and keep stirring by adding ghee and saffron till the mixture does not stick to the sides of the pan",
      "For Microwave: You can make this using a microwave as well (easier to avoid getting charred or burnt)",
      "Initial heat time for badam mixture with sugar is 10 to 15 minutes in the microwave",
      "Remove and follow the same steps heating it for another 10 minutes like above",
      "Transfer to a plate and cut according to your size requirements"
    ],
    "notes": []
  },
  {
    "id": "kunuku",
    "title": "Kunuku",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/kunuku.html",
    "ingredients": [
      "Thuvar Dhall — 1/2 cup",
      "Channa Dhall — 1 cup",
      "Urad Dhall — 1/4 cup",
      "Rice — 1/2 cup",
      "Dried Red Chilles — 5",
      "Green Chilles — 3",
      "Salt — 1 t.spoon",
      "Asoefitida— a small pinch",
      "Curry Leaves — a few",
      "Cooking oil for frying"
    ],
    "steps": [
      "Soak thuvar dhall, channa dhall, urad dhall, and rice in water for one hour",
      "Wet grind the above mix with chilles, and salt coarsely",
      "Add asoefitida, curry leaves",
      "Make small balls",
      "Deep fry in oil"
    ],
    "notes": []
  },
  {
    "id": "molagai-pachidi",
    "title": "Molagai Pachidi",
    "foodGroup": "pachadi-raitas",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/molagai-pachidi.html",
    "ingredients": [
      "Green chillies - 5 to 6 nos",
      "Asofoetida - 1/4 teaspoon",
      "Brinjal - 50 grams",
      "Tamarind - small size ball",
      "Jaggery - 1 teaspoon"
    ],
    "steps": [
      "Make a paste of 5 - 6 green chillies",
      "Heat a pan and pour oil, mustard and asoefitida powder in it",
      "Add the green chilli paste to this mixture and heat it",
      "Add the cut cubes (1/2 inch-3/4 cubes) of brinjal in this mixture with some tamarind water and let it boil",
      "Add salt and jaggery to this boiling mixture"
    ],
    "notes": []
  },
  {
    "id": "pineapple-gotsu",
    "title": "Pineapple Gotsu",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/pineapple-gotsu.html",
    "ingredients": [
      "Pine Apple 4-6 slices",
      "Tamarind Small Ball",
      "Coconut Scrape 2 Table spoon",
      "Green Chillies 3-4",
      "Jaggery 20 gms",
      "Turmeric Powder 1/2 tea spoon",
      "Jeera 1/2 Tea spoon",
      "Mustard and Urid 1/2 + 1/2 Tea spoon",
      "oil 1Table spoon",
      "Salt 2 Teaspoon",
      "Rice 1 Table spoon",
      "Curryleaf 4 Arc"
    ],
    "steps": [
      "Cut the pine appleto 1/2\" cubes",
      "Grind chilli,coconut Jeera, Rice together",
      "Squeeze the Tamarind with 3 cups of water",
      "Add salt and Turmric Powder and salt",
      "Add pine apple and boil for 4 minutes",
      "Add ground masalaand Boil for 3 minutes and season it"
    ],
    "notes": []
  },
  {
    "id": "vendiya-molagai",
    "title": "Vendiya Molagai",
    "foodGroup": "podis-pickles",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/vendiya-molagai.html",
    "ingredients": [
      "Green Chillies - 100gm",
      "Fenugreek - 2 table spoon",
      "Asafoedita - 1/2 Teaspoon",
      "Salt - 3 Tea spoon",
      "Lemon - 1 full (Squeezed)",
      "Ginglee oil - 3 Table spoons"
    ],
    "steps": [
      "Roast the Fenugreek to golden colour and powder with salt and asafoedita",
      "Wash and wipe green chillies",
      "Slit the chillies lengthwise and fill it with the ground powder",
      "Heat the ginglee oil and drop the stuffed chillies in it",
      "Keep stirring on a slow fire for 10 to 15 minutes",
      "When the skin of the chillies change colour ,remove from fire and add the squeezed lemon and mix well",
      "Serve with Dosai,curd Rice"
    ],
    "notes": []
  },
  {
    "id": "poondu-mulagaipodi",
    "title": "Poondu Mulagaipodi",
    "foodGroup": "podis-pickles",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/poondu-mulagaipodi.html",
    "ingredients": [
      "Red chilli - 2 Handful",
      "Gingelly oil - 3 tablespoons",
      "Garlic Peeled - 3 full garlic"
    ],
    "steps": [
      "Heat 3 tablespoon Gingely oil and fry2 handful of Redchilli to light brown colour",
      "Remove the oil and keep aside",
      "Peeloff 3 Full garlic and keep aside",
      "Now dry grind the roasted chilli with required salt to grind coarsely",
      "Then add cleaned garlic and grind rough",
      "Now mix well with a spoon and put it in a bowl",
      "Then pour the oil ( which was used for roasting) to the ground mixture",
      "Podi is ready to consume with Dosai or iddly"
    ],
    "notes": []
  },
  {
    "id": "ginger-honey-concoction-for-weight-loss",
    "title": "Ginger Honey Concoction for weight loss",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Post-Pregnancy"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/ginger-honey-concoction.html",
    "ingredients": [
      "Peeled Ginger - 100 gms",
      "Honey - 1/2 cup",
      "1 cup water"
    ],
    "steps": [
      "Put the ginger and water in a mixie and obtain the extract juice",
      "This can be used for 3 days",
      "Heat half cup of honey in a pan without water (do not let it get crusty)",
      "Add 1/3 of the ginger extract and add 5 raisins and let it simmer for 3-4 minutes",
      "Remove from heat and drink it hot",
      "Do not drink water for the next hour or two"
    ],
    "notes": []
  },
  {
    "id": "pathiya-saapadu-pepper-kozhumbu",
    "title": "Pathiya saapadu - Pepper Kozhumbu",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Post-Pregnancy",
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/pathiya-saapadu-pepper-kozhumbu.html",
    "ingredients": [
      "Pepper - 3 heaped tablespoons",
      "Jeera - 2 tablespoons",
      "Dhaniya (corriander seeds) - 1 teaspoon",
      "Red Chillies - 4",
      "Toor dhal - 3 tablespoons",
      "Rice - 1 tablespoon",
      "Urad dhal - 1 teaspoon",
      "Gingelly oil half cup",
      "Small onions if available (10 nos) or cut onions half cup (tea cup)",
      "2 cups of curry leaves",
      "Garlic 3 full",
      "Sundakai vattal (if available - it is in Indian stores) - 2 tablespoons to be cooked separately",
      "1 teaspoon Methi seeds fenugreek",
      "2 teaspoons mustard seeds (Note TEA spoon) for seasoning",
      "1 teaspoon urad dhal (Note TEA Spoon) for seasoning",
      "Tamarind 1 small lime size"
    ],
    "steps": [
      "Roast all above ingridients except garlic, sundakaai vattal, methi seeds and seasoning items to a golden brown color by using half teaspoon gingelly oil",
      "Grind this roasted stuff with tamarind without seeds, onion, curry leaves to a very fine paste.",
      "Remove it and add 4 cups of water.",
      "Add salt to taste and little jaggery if available.",
      "Allow it to boil.",
      "Keep a pan with quater cup of gingelly oil on the side.",
      "Heat it and roast sundakkai vattal, garlic and methi seeds and put it in the gravy.",
      "When the gravy becomes thicker (idly mavu consistency) remove it from the pan and season with the remaining gingelly oil.",
      "Ready to serve.",
      "Eat it with hot rice (gingelly oil or ghee optional)",
      "Adjust pepper for spice level (this is spicy version)",
      "You can eat with roasted paapad or kootu or vegetables."
    ],
    "notes": [
      "Lunch: Pepper kozhambu lasts over a week"
    ]
  },
  {
    "id": "pathiya-saapadu-milk-kanjee-conjee-post-pregnancy-recipe",
    "title": "Pathiya Saapadu - Milk Kanjee (Conjee) Post-pregnancy recipe",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Post-Pregnancy"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/pathiya-saapadu-milk-kanjee-conjee-post.html",
    "ingredients": [
      "Morning around 10 AM: Paal Kanji (Conji)",
      "This milk conji stimulates production of breast milk (Fenugreek and garlic are stimulants)",
      "Rice - 1 Handful rice (puyungal arisi preferred but regular rice is fine) for 2 glasses of conjee",
      "Jeera - 1 teaspoon",
      "methi seeds (vendhiyam) - 1.5 teaspoons",
      "garlic pods (pallu) - 6"
    ],
    "steps": [
      "Put ingredients together to get to mashed consistency",
      "Add a cup of milk to the mashed mixture and add sugar according to taste (just a bit)",
      "Drink 1 glass"
    ],
    "notes": []
  },
  {
    "id": "andhra-pulusu",
    "title": "Andhra Pulusu",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/andhra-pulusu.html",
    "ingredients": [
      "Bottle gourd- 9\" long",
      "Brinjal small- 3 nos",
      "Drumstick-1no",
      "Tomato-1no",
      "Sugar-1 teaspoon",
      "Tamarind extract-3 cups",
      "Salt- to taste",
      "Turmeric Powder-1/2 teaspoon",
      "Chillipowder-2 tea spoon",
      "Cuminseed - 1/2 teaspoon",
      "A pinch of asafoedita",
      "Mustard - 1 teaspoon",
      "Red chillies - 2 nos",
      "Curry leaf - few"
    ],
    "steps": [
      "Cut the vegetable into 2 \" length",
      "Add the cut vegetables with tamarind extract.",
      "Add salt,chillipowder,turmeric and boil till the vegetables get cooked.Before removing from the stove add sugar",
      "Heat two tablespoon of cooking oil and season with 1/2 teaspoon cuminseed, a pinch of asafoedita, 1 teaspoon of mustard , 2 red chillyies and curryleaf"
    ],
    "notes": []
  },
  {
    "id": "adai",
    "title": "Adai",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/adai.html",
    "ingredients": [
      "Raw rice - 1 cup",
      "Channa dhal - 1 cup",
      "Toor dhal - 1 handful",
      "Moong dhal - 1 handful",
      "Urad dhal - 1 tablespoon",
      "Red chillies - 8 nos",
      "Coconut scrapings - 1 cup",
      "Asafoetida - 1/2 teaspoon",
      "Ginger - 1 inch piece",
      "Cut onions - 1 cup",
      "Curry leaves - 8 leaves",
      "Coriander leaves chopped - optional",
      "Mustard - 1 teaspoon",
      "Urad dhal - 2 teaspoon",
      "Salt to taste",
      "Gingelly oil for seasoning and making adais"
    ],
    "steps": [
      "Soak chilly, dhals and rice together for 1 to 2 hours",
      "Grind the above ingredients coarsely with ginger",
      "Add salt, coconut scrapings, curry leaves, coriander leaves (optional) to the batter",
      "Heat one teaspoon of oil and season with mustard and urad dhal",
      "Add the seasonings to the batter",
      "Heat oil in the dosa pan and add the batter and spread it to make the adai crepes till it is golden brown",
      "Turn it around and heat till it is golden brown color"
    ],
    "notes": []
  },
  {
    "id": "aapam",
    "title": "Aapam",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/aapam.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgtDxgksIxQme9L9FzhOQIUvhHhCUi7UcQdkBuBwLPhtyOJcNFHz4ik9-l4elDJJTIn6h1fpXRUsgjVZKFc4i0Ax7wX4CdDxZhXfNNG2DMSd_1e5B4GKHeepvVOlFCmKXWFiwZGS1ttVPw/s1600/DSCF0246.JPG"
    ],
    "ingredients": [
      "Parboiled rice - 2 Cups",
      "Raw Rice - 2 cups",
      "Urad dhal - 2 tablespoons",
      "Fenugreek - 1 teaspoon",
      "Salt to taste"
    ],
    "steps": [
      "Soak all ingredients (without salt) together for 2 to 3 hours",
      "Wash well before grinding and grind it to a very fine consistency",
      "Remove the batter to a vessel",
      "Wash the grinder with one cup of water and heat this water to a conjee consistency",
      "Cool it and add it to the ground batter with salt (This congee makes it very soft)",
      "Allow it to ferment for 8 hours",
      "Pour one ladle in the aapam pan and rotate the pan so the batter is spread thin on the edges with a slight bulge in the center",
      "Cover it with the lid",
      "When it is done in a couple of minutes, remove it",
      "Make sure the center is well cooked",
      "This will go well with Coconutchutney( see recipe elsewhere in this blog) and coconut milk"
    ],
    "notes": []
  },
  {
    "id": "ginger-chutney",
    "title": "Ginger Chutney",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/ginger-chutney.html",
    "ingredients": [
      "Peeled and Cut Ginger - 1/2 Cup",
      "Tamarind - 1 Lemon size ball",
      "Red chillies - 7 nos",
      "Jaggery - 1 teaspoon",
      "Oil - 2 teaspoons",
      "Mustard seeds - 1 teaspoon",
      "Urad dhal - 2 teaspoons",
      "Asafoetida - 1/2 teaspoon",
      "Curry leaves - 7 leaves",
      "Salt to taste"
    ],
    "steps": [
      "Heat oil and season with mustard seeds, urad dhal, curry leaves, asafoetida and keep aside",
      "In the same pan, roast red chillies and add gingery",
      "Sautee for 10 minutes",
      "Now grind the chillies, ginger, jaggery, tamarind, salt together with two tablespoons of water",
      "When it is ground well, add the seasonings which you kept aside initially and grind for 1 minute",
      "Serve with Pessarattu"
    ],
    "notes": []
  },
  {
    "id": "pessarattu-full-green-gram-dosai",
    "title": "Pessarattu (Full green gram dosai)",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/pessarattu-full-green-gram-dosai.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjyQq2disDfag_G6Y0xIziTz5FdoIMPdUZUNOjphIfXrL4C_uKp3MvJirtEWgs4gyTU9HAYmQ1i-NyKE4tWQaNQlLzno-gxp15bO1ezn_WEquYMRnOjr7oPlsBm5xRyGm_U-jgZtLrkOxY/s1600/Pesarattu.JPG"
    ],
    "ingredients": [
      "Full green gram - 2 teacups",
      "Raw rice - 1 teacup",
      "Ginger - 1 inch piece",
      "Green chillies - 3",
      "Cut onions - 1 cup",
      "Chopped Coriander leaves - 3 tablespoons",
      "Jeera - 1/2 teaspoon",
      "Salt to taste"
    ],
    "steps": [
      "Soak green gram and rice together for 4 hours",
      "Wash well and grind this to a paste (idly batter consistency) with ginger and green chilly",
      "Keep it refrigerator without allowing it to ferment",
      "When you need to make the pesarattu, add salt, cut onions, jeera and coriander leaves",
      "Make it like thin dosas (crepes)",
      "Add 1 teaspoon of gingelly oil (or any vegetable oil) and turn it the other side to grill it to golden brown color",
      "Serve with giner chutney"
    ],
    "notes": []
  },
  {
    "id": "coconut-chutney",
    "title": "Coconut Chutney",
    "foodGroup": "chutneys-thovayals",
    "tags": [
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/coconut-chutney.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi6-jvzDmPTcZFIIma5NNi0IVJPXJv11ciRimO3EH3-TIT-Oz8VHhYFzARCWyntUP1vu0iJTncz-NWQYHJ9uE-aNtIqfpQSTGcT08g_mtpixaacvJQuB4uyMC2pPFHqkMcvPm1k0hQQvgA/s1600/DSCF0245.JPG"
    ],
    "ingredients": [
      "Red chilli [roasted in oil] - 7 nos.",
      "Tamarind pulp - 2 teasp",
      "Salt to taste",
      "Mustard seed -1 teasp",
      "Asafoetida---1/4 teasp",
      "Urud dhal---4 teasp"
    ],
    "steps": [
      "Grind chilli,salt, tamarind to a fine paste",
      "Now add coconut and grind for 1 min without adding water",
      "Then roast mustard, urud dhal ,asafoetida in 2 teasp of oil and add this to the chutney",
      "Grind briefly for 1/2 minute",
      "Mix this chutney with urad dhal rice.",
      "Avial and appalam, vadagam can be used as side dish."
    ],
    "notes": []
  },
  {
    "id": "morekazhi",
    "title": "Morekazhi",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/morekazhi.html",
    "ingredients": [
      "Plain Rice flour-1/2 Cup",
      "Buttermilk or churned curd-1cup",
      "Salt-to taste",
      "Channa dhall- 1 Teaspoon",
      "Mustard- 1/2 Teaspoon",
      "Redchilli-5nos",
      "Asafoeditta-1/2 Teaspoon",
      "Curry leaf- 10 nos",
      "Oil- 2 Tablespoon"
    ],
    "steps": [
      "· Heat oil",
      "· Add mustard, channadhall,asafoedittaand broken Red chilli for seasoning.",
      "· Now add Riceflour into the butter mlik with salt and mix well.",
      "· Add this mixture into the seasoning and stir wellto avoid lumps",
      "· Keep stirring for 7-10 minutes.",
      "· If necessary you can add another 1/2 cup of water to make it soft.",
      "· Touch Kazhi with wet hand to make sure whether it is cooked.",
      "It won't stick to the hand."
    ],
    "notes": []
  },
  {
    "id": "brinjal-with-coconut-milk-gravy",
    "title": "Brinjal with coconut milk Gravy.",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/brinjal-with-coconut-milk-gravy.html",
    "ingredients": [
      "Brinjal-small-10nos",
      "Coriander seeds-1 tablespoon",
      "Cumin seed-1teaspoon",
      "Chilli powder-1 1/2 teaspoon",
      "Salt -to taste",
      "Cutonion -5tablespoon",
      "Coconut milk-300ml",
      "Cooking oil-4 tablespoon"
    ],
    "steps": [
      "· Grind all masala ingredients including onion.",
      "· Slit the Brinjal and stuff the ground masala.",
      "· Heat the cooking oil in a pan and add the stuffed Brinjal and cook in slow heat",
      "· When the brinjal is done add the coconut milk and curry leafs,",
      "· Allow it to simmer for 3-5 minutes.",
      "· Remove and serve with chappathi or with any cooked rice."
    ],
    "notes": []
  },
  {
    "id": "goduma-mavu-dosai-wheat-dosai-good-for-diabetics",
    "title": "Goduma mavu dosai (Wheat dosai - good for diabetics)",
    "foodGroup": "tiffin-breakfast",
    "tags": [
      "Diabetic-Friendly"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/goduma-mavu-dosai-wheat-dosai-good-for.html",
    "ingredients": [
      "Rice flour - 1 Tumbler",
      "Goduma mavu heaps (wheat) - 2 tumblers",
      "Some buttermilk",
      "Dark Pink onion – 1",
      "Green Chilli – 3",
      "Ginger – 1 bit",
      "Jeera – 1 spoon",
      "Salt to taste",
      "Seasoning - Mustard and Urad Dhal"
    ],
    "steps": [
      "Sautee Onion, Green chilli and ginger till onion is transparent",
      "Mix this with the flour mixtures and add jeera and salt",
      "Mix the flour to dosa consistency and season with Mustard / Urad dhal"
    ],
    "notes": []
  },
  {
    "id": "kadanja-keerai-spinach-gravy",
    "title": "Kadanja keerai (Spinach gravy)",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/keerai-saru-spinach-gravy.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgD6k0O8mRxWtLPUL2AOF0vMXuWeKmURAUCPO4rzTU7anTe3rr2ZbZJK5NLlkJ7vhfCW3elEutwazAj-8mkVIdZF7MT22evU7m2al2Wv1wrzYJL6LaH89exDv4ysEPUf1EyTh9Y89Tiexw/s1600/kadanchakeerai.JPG"
    ],
    "ingredients": [
      "Garlic- 5 pods",
      "Asoefetida powder - a pinch",
      "Spinach - small bunch",
      "Sugar - a pinch",
      "Water - 1/2 cup",
      "Urad dhal, mustard seeds - for seasoning (vagar)",
      "Red chillies - 4 to 5 pieces"
    ],
    "steps": [
      "Boil half a cup of water and add Asoefitida powder, salt as needed and 5 pods of garlic to this water",
      "Add a pinch of sugar to this",
      "Let it boil well",
      "Cut spinach and add it to this boiling water",
      "Squeeze the spinach inside and cover the vessel",
      "Let it boil on medium heat (make sure the water does not dry up)",
      "Grind the spinach mixture",
      "Variation:",
      "Add narthanga pickle one piece and 1 tablespoon of chopped, sauteed onions to the boiling spinach mixture before adding spinach",
      "For vagar/thallipu - add urad dhal, mustard, asoefitida powder, 4-5 red chillies and the black vadam (optional) to a bit of oil",
      "Let the mustard splutter and add it to the ground spinach."
    ],
    "notes": []
  },
  {
    "id": "mango-thokku-mangai-pickle",
    "title": "Mango Thokku (Mangai pickle)",
    "foodGroup": "podis-pickles",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/mango-thokku-mangai-pickle.html",
    "ingredients": [
      "Raw Mango-2nos ( Scrap it)",
      "Chiili Powder-3Heap Tabe spoon",
      "Gingely oil-1/2 Tea cup",
      "Asafeditta-1/2 Teasppon",
      "Fenugreek Powder-1/2 Teaspoon",
      "Turmeric Powder-1/2 Tea spoon",
      "Mustard Seeds-1 Tea spoon",
      "Salt to taste",
      "Jaggery-3 Table spoon"
    ],
    "steps": [
      "Heat ½ cup oil and season the Mustard and Asafoeditta",
      "Add Mango Scrapings with salt and turmeric powder and lower the flame",
      "Cover with a lid and stir well every 5 minutes (or to avoid overheating)",
      "When the mango is cooked well, add chillipowder and mix well",
      "Keep it for 5 to 10 minutes",
      "Taste for salt and spice levels",
      "Store in a Glass container"
    ],
    "notes": []
  },
  {
    "id": "idli-podi-mulagai-podi",
    "title": "Idli podi (Mulagai podi)",
    "foodGroup": "podis-pickles",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/idli-podi-mulagai-podi-variety-1.html",
    "ingredients": [
      "Red chilli -1 Tea cup",
      "Urad dhal-3 Table spoon",
      "Channa Dhal-2 Table spoon",
      "Asafoeditta-1 Teaspoon",
      "In case You don’t prefer channa dhal, add urad dhal 5-6 Table spoon."
    ],
    "steps": [
      "Dry roast the Dhals to golden colourwith Asafoeditta",
      "Add ½ Teaspoon oil and fry red chilli to dark brown reddish colour",
      "Add salt and grind to a coarse dry mixture"
    ],
    "notes": []
  },
  {
    "id": "urad-dhal-rice",
    "title": "Urad Dhal Rice",
    "foodGroup": "rice-dishes",
    "tags": [
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/urad-dhal-rice.html",
    "ingredients": [
      "Rice-1cup",
      "Urad dal-1/4 cup",
      "Fresh coconut ( scraped)-1cup",
      "Fenugreek-1teaspoon",
      "Salt to taste",
      "Gingely oil-1Table Spoon"
    ],
    "steps": [
      "Roast urad dhal in a Dry pan to golden colour",
      "Remove and mix with the rice and wash well",
      "Add 3 to 3 ½ cups of water (depends on the variety of rice ) salt ,fenugreek, oil and coconuts scrapings and cook well",
      "Remove and eat with Avial and coconut Thuvaiyal ,Appalam or onion Vadagam"
    ],
    "notes": []
  },
  {
    "id": "kothu-paratha",
    "title": "Kothu Paratha",
    "foodGroup": "tiffin-breakfast",
    "tags": [
      "Quick & Instant"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-20",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/kothu-paratha.html",
    "ingredients": [
      "Paratha (can use readymade Kaawan Malaysian Paratha from Indian stores instead of this)",
      "Maida flour—1 cup",
      "Salt---1/4 teasp",
      "Ghee---1/4 cup",
      "Water ---Enough to make the dough",
      "Gravy for Kothu Paratha",
      "Onion - Cut 1",
      "Green chillies - 4",
      "Carrot - 1",
      "Beans - 10",
      "Potatoes - 1",
      "Tomatoes - 3",
      "Turmeric Powder - 1/2 teaspoon",
      "Coriander Powder - 2 teaspoons",
      "Chilli Powder - 2 teaspoon",
      "Garam Masala - 1 teaspoon"
    ],
    "steps": [
      "Paratha",
      "Mix salt, a little ghee and little water",
      "Now rub in the flour and knead well to make soft dough.",
      "Keep aside for 1 hour",
      "Then make the dough into lime size balls",
      "Press the balls with a rollerspin.to make 1/8 inch thick rotis",
      "Now spread ½ teasp of ghee over the rotis,and pleat it like a fan folding",
      "Now fold them into circle pieces and again roll them to ¼ inch thick rotis",
      "Heat a pan and roast the paraths to golden brown color",
      "Serve with any side dish.",
      "Exess rotis can be used for kothu parathas.",
      "Gravy for Kothu Paratha",
      "Heat 4 teasp of cooking oil and sauté all cut vegetables, and stir well",
      "Add salt, turmeric powder, coriander powder, chilli powder and garam masala powder",
      "Cut 4 parathas into small bits.",
      "When the vegetables are cooked ,add the paratha bits, and mix well",
      "Remove from fire",
      "Ggarnish with coriander leaves and serve hot."
    ],
    "notes": []
  },
  {
    "id": "coconut-substitute-powder-for-diabetics-and-hypertension",
    "title": "Coconut substitute powder for diabetics and hypertension",
    "foodGroup": "podis-pickles",
    "tags": [
      "Diabetic-Friendly"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-18",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/coconut-substitute-powder-for-diabetics.html",
    "ingredients": [
      "Rice - 1 cup",
      "Urad dhal - 1/2 cup",
      "Coriander seeds - 1 heap tablespoon",
      "Jeera (cumin seeds) - 3 heap tablespoons",
      "Fried gram (Pottu kadalai) - 3 cups"
    ],
    "steps": [
      "Heat a pan and roast the rice and urad dhal in the pan to gold color",
      "Add coriander and jeera to the pan and stir for 5 minutes",
      "Switch off and add the pottu kadalai (fried gram) to this mixture",
      "Powder it in the mixie without water and store it in the freezer"
    ],
    "notes": []
  },
  {
    "id": "curd-chutney-for-idly-or-dosa",
    "title": "Curd chutney for idly or dosa",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-18",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/curd-chutney-for-idly-or-dosa.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg6PAftlyOjq_nfJNhBqbR4HF9iG-KTjHZTpTnDuur6MuiMWsHm77H4jYBMfoKJZkzY9yS343hyphenhyphen2Uhak4KH7Z90wK_TISY41yxmqMxgx7XPQvW-Q8fAiEeUctprIZHLVbY716FcVn8DeWQ/s1600/thayir+chutney.JPG"
    ],
    "ingredients": [
      "Red chilly - 6 nos",
      "Fried gram (pottu kadalai) - 2 tablespoon",
      "Coconut scraping - 4 tablespoon",
      "Cut onion - 2 tablespoon",
      "Mustard seeds - 1/2 teaspoon",
      "Urad dhal - 1 teaspoon",
      "Curry leaves - 6 leaves",
      "Oil - 1 teaspoon",
      "Curd - 1/2 cup",
      "Salt to taste"
    ],
    "steps": [
      "Grind all the ingredients except the onion, urad dhal, mustard and curry leaves to a fine paste",
      "Heat oil and season with mustard, urad dhal, curry leaves and the onion",
      "Sautee the onion till golden color and add to the ground paste",
      "Add curd and mix well",
      "ALTERNATE OPTION: You can include sauteed onion while grinding"
    ],
    "notes": []
  },
  {
    "id": "idly-or-dosai-mavu-batter",
    "title": "Idly or Dosai Mavu (Batter)",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-18",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/idly-or-dosai-mavu-batter.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEir5C1l7W9BTR6wHL7DKtlwdDycjTwe7WIDP-M42ZdNIQBVEKMfo_t130kpciIbPmBPOOnsarx2NiCZnMe9yzkWRKNF7wks5ATpoe6ZBbwkNMY7Tv9jGcGsRF-ABMUTnaRaPtLjUEpQA-E/s1600/IMG_0676.JPG",
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiI6oZ3xL1CTZNWcwK7yf4v8cpXGHtZp4XyIKp0H4IDjKINBqBscIs5FCD2nvSomLhoIG6WUFeYcfAQeBvud0d8BHwYR0MPsk29fwIlBTcea9Mn1V7i_l8O3Syg3K95wwfdpf6pQztvvhg/s1600/IMG_0677.JPG"
    ],
    "ingredients": [
      "Idly Rava - 5 cups OR Idly rice (parboiled rice) - 4 cups",
      "Urad Dhal whole - 1 cup",
      "Salt to taste"
    ],
    "steps": [
      "Soak the rice and dhal separately for 8 hours (or overnight) in USA.",
      "In humid places like Madras, India, 2 hours of soaking is sufficient",
      "Wash the grinder well",
      "URAD DHAL GRINDING:",
      "Wash the urad dhal 3 or 4 times to get rid of the dirt and load it in the grinder",
      "Grind it for 10 minutes initially with very little water (1/2 cup of water)",
      "After 10 minutes add another half cup of water",
      "The texture should be very soft and puffy",
      "After 10 minutes add another half cup of water and grind it to a spongy texture",
      "Remove the urad batter",
      "IDLY RAVA / IDLY RICE GRINDING:",
      "Wash the idly rava 3 or 4 times to remove the dirt",
      "Now load this in the grinder to a very soft consistency.",
      "No need to add water to this unless it is required (e.g. grinder does not grind)",
      "Grind it for 20 minutes and remove the batter",
      "Before adding salt, wash the grinder with quarter cup of water and add this water to the idly rava batter.",
      "Add salt and mix thoroughly with urad dhal batter",
      "Ferment it overnight (Use a large sized vessel)",
      "STEAMING IDLY",
      "Next day use this batter to load a idly mould/stand",
      "Steam for 15 minutes without the weight in the idly stand",
      "Same batter can be used for making dosas"
    ],
    "notes": []
  },
  {
    "id": "cold-and-chest-congestion-remedy-for-baby-3-months",
    "title": "Cold and chest congestion remedy for baby (3 months +)",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Baby & Kids"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-18",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/cold-and-chest-congestion-remedy-for.html",
    "ingredients": [
      "Betel leaves - 2 numbers (available at indian stores)",
      "Asaefoetida (Perungayam) powder - 1/8 teaspoon",
      "Garlic pod - 1 number",
      "Ginger - 1/4 inch bit with skin"
    ],
    "steps": [
      "Grind all the ingredients together with one tablespoon of water",
      "Filter this juice",
      "Give this to the baby in the morning like medicine",
      "WITH A SYRINGE PRESS THE TONGUE with the syringe TILL ALL THE EXTRACT GOES INSIDE THE BABY's mouth.",
      "CAUTION: DO NOT LEAVE THE TONGUE or the liquid will be directed to the nose.",
      "The baby will scream but it will get out all the phlegm outside soon (like a vomit)",
      "DO NOT GIVE WATER IMMEDIATELY",
      "This will also aid digestion if you give it once a week.",
      "For the cold give it once in three days."
    ],
    "notes": []
  },
  {
    "id": "stomache-nausea-remedy-for-adults",
    "title": "Stomache / Nausea remedy for adults",
    "foodGroup": "remedies-wellness",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-18",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/stomache-nausea-remedy-for-adults.html",
    "ingredients": [
      "Fresh ginger - 50 gms (size of your hand's palm)",
      "Sugar - 1/2 cup or according to taste",
      "Fresh lemon juice or bottled concentrate - 3/4 cup",
      "Warm water - 3 teacups"
    ],
    "steps": [
      "Grind the ginger with the skin and warm water (3 teacups) two times",
      "Extract the juice and filter it",
      "Add sugar and lemon juice",
      "Drink this two to three times in the day preferably in empty stomach"
    ],
    "notes": []
  },
  {
    "id": "onion-sambar",
    "title": "Onion sambar",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-14",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/onion-sambar.html",
    "ingredients": [
      "Red chillies----10 Nos",
      "Coriander seeds---3 Table spoon",
      "Channa dhal---1 Tablelspoon,",
      "Fenugreek seeds---1Teaspoon,",
      "Wet coconut scrapings---3Tablespoon",
      "Tamarind powder---3Teaspoon",
      "Turmeric powder---1/2 Teaspoon",
      "Salt---To taste,",
      "Toor dhal---3/4 Cup",
      "Peeled pearl onions---150 Gms,",
      "Green chillies---3 Nos,",
      "Mustard seeds---1 Teaspoon",
      "Urad dhal---2 Teaspoon,",
      "Cooking oil---3 Tablespoon",
      "Curry leaves---1 2 Leaves,",
      "Coriander leaves--- For dressing."
    ],
    "steps": [
      "Cook dhal in a cooker with ½ teasp of asafetida and keep aside.",
      "Heat 2 tblsp of oil and sauté the onions with green chilies to golden colour and add to the dhal.",
      "Add tamarind powder, turmeric powder, and salt",
      "Allow the onions to cook for 5 minutes.",
      "Heat a pan and roast all spices except urad dhal and mustard seeds to golden colour and grind them to a fine paste.",
      "Add this paste to the gravy and allow it to simmer for 10 minutes.",
      "Season with urad dhal and mustard seeds and coriander leaves, with 1table spoon of oil.",
      "Garnish with coriander leaves",
      "1/2 Teasp of jaggery can be added to enhance the taste.",
      "In the place of onions vegetables like drumstick, brinjal, pumpkins and capsicums can be used.",
      "serve hot with rice."
    ],
    "notes": []
  },
  {
    "id": "poricha-kozhambu",
    "title": "Poricha kozhambu",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-14",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/poricha-kozhambu_14.html",
    "ingredients": [
      "Red chilli—2 nos,",
      "Black pepper-- 3Teasp",
      "Cumin seeds---2 Teasp",
      "Green gram dhal (paasip paruppu - kootu paruppu)---1/2 Cup",
      "Ghee---1 Teasp,",
      "Coconut scrappings---3 Tablesp,",
      "Small onions---5Nos"
    ],
    "steps": [
      "· Except onions,coconut,and green gram dhal",
      "· Roast all ingredients with ghee to goldenbrown colour.",
      "· Then grind them to a fine paste with coconut,onions and keep itaside.",
      "· Now keep a pan on stove and roast green gram dhal mildly and cook for 15Minutes.",
      "· Add cut Drumsticks or Ribbed gourd or Brinjals to the desired amount.",
      "· Add salt,turmeric powder,and ground masala.,and allow it to simmer for 20 Minutes",
      "· Remove from fire and season with 1 Teasp of mustard seeds ½ Teasp of Cumin seeds and 10 numbers of Curry leaves.",
      "· Remove from fire and serve hot with Rice."
    ],
    "notes": []
  },
  {
    "id": "milk-kozhukkattai",
    "title": "Milk kozhukkattai",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-11",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/milk-kozhukkattai.html",
    "ingredients": [
      "Raw rice---1cup,",
      "Milk--- 1 Littre,",
      "Jaggery---300 gms,",
      "Chopped and fried cashewnuts---3teasp,",
      "Powdered cardamom---1/2 teasp,",
      "Coconut scrapings---1 cup."
    ],
    "steps": [
      "· Soak rice for 1 hour.",
      "· Wash the rice well and grind with coconut to a fine paste",
      "· Heat a pan ,add 1 teasp of ghee and add the rice paste",
      "· Stir well to avoid lump formation",
      "· Remove from stove after 15 minutes.",
      "· Knead the dough well and make it to pearl sized balls and keep aside.",
      "· Now boil the milk to rise up",
      "· Add the rice balls slowly with little gap in between and allow it to cook.",
      "· Once the balls are cooked they will come up",
      "· Now slowly add the jaggery to the milk mixture and allow it to simmer for 10 minutes.",
      "· When the jaggery is mixed well with milk remove from the stove.",
      "· Now add powdered cardamom,cashewnuts and 2 teasp of ghee and servehot."
    ],
    "notes": []
  },
  {
    "id": "stuffed-capsicum-green-bell-pepper",
    "title": "Stuffed Capsicum (Green Bell Pepper)",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-11",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/stuffed-capcicum.html",
    "ingredients": [
      "Medium size Capsicum (Bell Pepper Green)---4 Nos,",
      "Boild Potatoes---2 Nos",
      "Carrot---1",
      "Green peas---1/2 Cup,",
      "CutOnion---1Cup,",
      "Ginger Garlic paste---1/2 Teaspoon,",
      "Coriander leaves---1/4 Cup,",
      "Cooking oil---2 Table spoon.",
      "Mustard seed---1/2Teaspoon",
      "Cumin seed---1/2 Teaspoon,",
      "Grated cheese or Butter---2 Table spoon",
      "Salt---To taste,",
      "Chilli powder ---1 Teaspoon",
      "Turmeric powder---1/4 Teaspoon"
    ],
    "steps": [
      "Wash and Scoop out seeds from capsicums",
      "Take little salt in hand and smear inside and outside of the capsicums, and keep aside for 15 Minutes.",
      "Cut all vegetables finely.",
      "Heat oil in a pan ,add mustard and cumin and allow it to splutter.",
      "Now add cut onions and ginger garlic paste,then vegetables with mashed potato.",
      "Add chilli powder, turmeric powder, and salt and stir for 10 minutes",
      ".Remove fom fire.",
      "Now drain the water from capsicum and fill it up with cooked vegetables.",
      "At the top sprinkle cheese or butter liberally and bake it for 10 minutes.",
      "Caution---Keep an eye on the oven after 5 minutes to avoid the tomatoes getting charred.",
      "Garnish with chopped coriander and serve hot with puri or roti."
    ],
    "notes": []
  },
  {
    "id": "bombay-chutney",
    "title": "Bombay chutney",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-11",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/bombay-chutney_11.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgXrJ3qO_ohj30O1Y-4Pes2pauKGo0uN4yvtLCfKFoGqdUfJL0kyMrUf8vWejJ9-vGuhyr0m6RlfxL5DbaL8DcXnhtUDaOFQmhcYayR4-obzCVxQ3gF10Yob_NyjBBnk6OoHFnYnp_902o/s1600/DSCF0632.JPG"
    ],
    "ingredients": [
      "Onion---1",
      "Big Green chilli---5nos",
      "Ginger---1/2 Inch bit",
      "Channa dhal powder---1/2 Cup",
      "Turrmeric powder---1/2Teaspoon",
      "Salt---To taste",
      "Cooking oil---3Tabelspoon",
      "Mustard seeds---1,2 Teaspoon",
      "Urad dhal---1Teaspoon",
      "Curry leaves –To taste."
    ],
    "steps": [
      "Cut the onion to 1inch pieces.",
      "Grind chillies and ginger coarsely",
      "Heat oil , add mustard urad dhal and curry leaves",
      "Add chopped Onions and ground ginger,chilli",
      "Keep stirring till onions become golden colour.",
      "Mix channa dhal powder, salt and turmeric powder in 2 Cups of water and pour it to the seasoned onion, and keep stirring for10 minutes.",
      "Add ½ Teasp of lime juice if you wish."
    ],
    "notes": []
  },
  {
    "id": "instant-mango-pickle",
    "title": "Instant mango pickle",
    "foodGroup": "podis-pickles",
    "tags": [
      "Quick & Instant"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/instant-mango-pickle.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgp_b9T8K6kR2PJA066nHJHSXLh6oM6-HALXfkZCKNZBLU0dX9j51hYGa4PNEEhruTCem5rZ7G6dv4u8HBud8aWBEpXSFW4fhASC6m2wqbche6NPIBxYWB-cOIMgm1mstRgiPKJtJIbqb0/s1600/DSCF0327.JPG"
    ],
    "ingredients": [
      "Mango---1 medium size,",
      "Salt---1Table spoon,",
      "Turmeric powder---1/2 Teaspoon,",
      "Redchilly powder---3Teaspoon,",
      "Asafotida powder---1/2 Teaspoon,",
      "Fenugreek powder---1/2 Teaspoon,",
      "Sugar or Jaggery---1/2 Teaspoon.",
      "Gingelly oil---4Table spoon,",
      "Mustard seed---1 Teaspoon."
    ],
    "steps": [
      "· Wash and cut the mango to 1/4 inch pieces.",
      "· Add all powders to the mango",
      "· Heat the oil and add mustard seeds,",
      "· When it splutters add asafetida and fenugreek powder.",
      "· Pour it with oil to the mango mixture",
      "· Mix well",
      "· keep for 1 hour and serve."
    ],
    "notes": []
  },
  {
    "id": "rice-and-dhal-payasam",
    "title": "Rice and Dhal Payasam.",
    "foodGroup": "rice-dishes",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/rice-and-dhal-payasam.html",
    "ingredients": [
      "Rice---1/4 cup",
      "Green gram Dhal—1/4cup",
      "Channa Dhal—1/4 cup.",
      "Coconut milk---2cups.",
      "Jaggery---300 gm",
      "Cashewnut---12 Nos",
      "Powderd cardamom----1/2 teaspoon",
      "Ghee----3T able spoon"
    ],
    "steps": [
      "· Heat 1teasp of ghee and",
      "· Fry rice, dhal together.",
      "· Cook this with 3 cups of water in a pressure cooker.",
      "· Heat 1cup of water , add jaggery and bring to a syrup consistency.",
      "· Filter the syrup to remove dust.",
      "· Add syrup to the cooked rice dhal mixture and stir well.",
      "· Keep it on the stove for 10 minutes.",
      "· Add coconut milk and fried cashewnut and cardamom.",
      "· Stir well and serve.",
      "Caution---Once coconut milk is added DO NOT allow the payasam to simmer for a long time."
    ],
    "notes": []
  },
  {
    "id": "rava-kesari",
    "title": "Rava kesari",
    "foodGroup": "sweets-desserts",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/rava-kesari.html",
    "ingredients": [
      "Rava-----1 cup,",
      "Sugar 1 1/2, cup;",
      "Ghee----3/4 cup,",
      "Cashewnut----10 Nos,",
      "Raisins----15Nos",
      "Powdered cardamom---3/4 Teasp;",
      "Safron -Optional.",
      "Kesari powder-----1/2 Teasp"
    ],
    "steps": [
      "· Heat 1 Tablebspoon of ghee in a pan.",
      "· Add Rava and fry for 5 minutes.",
      "· Boil 2 cups of water and add to rava and stir well.",
      "· Add sugar and kesari powder",
      "· Avoid lump formation by constant stirring.",
      "· Add the entire amount of ghee",
      "· Keep the flame low ,and stir for 10 minutes.",
      "· Remove from fire,",
      "· Fry cashewnuts , raisins and add to the kesari",
      "· Finally add powdered cardamom .",
      "· Stir well and serve."
    ],
    "notes": []
  },
  {
    "id": "brinjal-stuffing",
    "title": "Brinjal Stuffing",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-10",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/brinjal-stuffing.html",
    "ingredients": [
      "Brinjal---2nos",
      "Cuminseed 1/2teasp",
      "Coriander-seed--1teasp",
      "Groundnut--3 tea spoons,",
      "Coconut scrapings--2table spoons,",
      "Ginger--1 inch,",
      "Garlic-4pods,",
      "Chilly powder-3teasp",
      "Turmeric powder-1/2teasp",
      "Salt-to taste",
      "Oil -4 Table spoon",
      "Tamarind extract -4tablespoons"
    ],
    "steps": [
      "· Ground all masala ingredients to a fine paste",
      "· Wash and wipe brinjals and slit in the center",
      "· Fill up the opening with the masala paste",
      "· Keep a pan on the stove and",
      "· Heat the oil and put the stuffed brinjals.",
      "· Keep the fire low and allow it to cook for 5 min",
      "· Now add tamarind extract and cook for 5 more min",
      "· Remove from fire garnish with coriander leaves",
      "Healthy option 2:",
      "Ground all masala ingredients to a fine paste",
      "Wash and wipe brinjals and slit in the center",
      "Fill up the opening with the masala paste",
      "Steam (no water in the brinjals) it for 10 minutes without the weight in pressure cooker",
      "Heat 2 tablespoon oil (1/2 of the original recipe) and put the stuffed steamed brinjals",
      "Keep the fire low and allow it to roast for 5 to 10 minutes (till the skin shrinks)",
      "Remove from fire garnish with coriander leaves"
    ],
    "notes": []
  },
  {
    "id": "baby-colic-or-gas-remedy-2-months-or-older-babies",
    "title": "Baby colic or gas remedy (2 months or older babies)",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Baby & Kids"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/baby-colic-or-gas-remedy-2-months-or.html",
    "ingredients": [
      "Jeera (Cumin seeds) - 1 heap teaspoon",
      "Water - 4 ounces"
    ],
    "steps": [
      "Dry roast the jeera (cumin seeds)",
      "When it is golden color, add 4 ounces of water and boil it till it reduces to 2 ounces",
      "Filter the jeera water so no jeera bits are present in the water",
      "Let it cool a bit till it is lukewarm",
      "Give it to the baby when it is lukewarm"
    ],
    "notes": []
  },
  {
    "id": "baby-constipation-remedy-from-2-months-onwards",
    "title": "Baby Constipation Remedy (from 2 months onwards)",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Baby & Kids"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/baby-constipation-remedy-from-2-months.html",
    "ingredients": [
      "Raisins - 5 pieces (Can be increased to 9 pieces by 4th month)",
      "Water - 3 ounces"
    ],
    "steps": [
      "Place the raisins in the water and let it soak for an hour",
      "Microwave or boil the raisin water till it reduces to 1.5 ounces",
      "Squeeze the raisins and filter the water twice to avoid any raisin fibers",
      "Give the warm water (NOT HOT) to the baby",
      "She will poop within a day"
    ],
    "notes": []
  },
  {
    "id": "baby-cough-remedy-for-over-3-5-months-old",
    "title": "Baby cough remedy (for over 3.5 months old)",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Baby & Kids"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/baby-cough-remedy-for-over-35-months.html",
    "ingredients": [
      "A tiny piece of cinnamon stick (1/2 inch)",
      "Water - 3 ounces"
    ],
    "steps": [
      "Place the cinnamon in the water",
      "Heat the cinnamon water until it reduces to1 ounce",
      "When the cinnamon extract is warm give the baby 1 to 2 teaspoons of this extract"
    ],
    "notes": [
      "Note: You can add honey if the baby likes it sweet"
    ]
  },
  {
    "id": "cold-remedy-for-baby-newborn",
    "title": "Cold remedy for baby (newborn)",
    "foodGroup": "remedies-wellness",
    "tags": [
      "Baby & Kids"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-05",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/cold-remedy-for-baby-newborn.html",
    "ingredients": [
      "Coconut oil - 2 teaspoon",
      "Camphor pieces - 1 tablet"
    ],
    "steps": [
      "Heat coconut oil in a ladle (Karandi)",
      "Switch off and add camphor",
      "Show the baby over the camphor vapors keeping the baby at least 10 inches away from the hot ladle",
      "Baby may cry but it is good for the runny nose and you will notice that the nose does not drain after this",
      "CAUTION: Hold the baby tightly to avoid touching the ladle"
    ],
    "notes": []
  },
  {
    "id": "sodhi",
    "title": "Sodhi",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-04",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/sodhi.html",
    "ingredients": [
      "Coconut Milk: 2 tins,",
      "Beans: 15nos,",
      "Carrot: 2 nos,",
      "Cauliflower: 10 Florets,",
      "Drumstick: 2 nos(if Available)",
      "Potato: 2 nos",
      "Cashew: 25 gms * to grind",
      "Green chillies: 10Nos * to grind",
      "Ginger: 25 gems * to grind",
      "Lemon: 2-medium size",
      "Salt: to taste,",
      "Oil: For Seasoning,",
      "Urad Dhal 2 Teaspoon,",
      "* ingredients to grind"
    ],
    "steps": [
      "Heat 2 teaspoon oil & add cut onions.",
      "Fry to golden color & keep aside.",
      "Cut all other vegetables to 2inches long & boil with little water .",
      "When finished add cashew ,ginger,chili paste,fried onion,salt and coconutmilk.",
      "Don't allow the gravy to boil.",
      "It should be like Morekolambu",
      "Remove from fire",
      "Heat little oil and season with Mustard, Urad dhal & Curryleaves.",
      "After 5 minutes add Lime juice"
    ],
    "notes": [
      "Serving size - for 6 people"
    ]
  },
  {
    "id": "kootan-sadham",
    "title": "Kootan Sadham",
    "foodGroup": "rice-dishes",
    "tags": [
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-04",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/kootan-sadham.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg3CrSwBPZ2ZaZxPU9mgQcWJFYj3FJGPuGPn3r20ch7HgwW0kFalfkp0tPwEumS6Zvzj4aF8gh48aMfIV_Ahdv6SWfhwmDaqckpPG5sp36yRSA2wosL7LbpZrWkkjgxJtL_QcH8xf17nCs/s1600/kootam+sadam.JPG"
    ],
    "ingredients": [
      "Rice - 1 cup",
      "Toordhal - 1/2 cup",
      "Water - 2 glasses",
      "Banana (Raw) - 1",
      "Brinjal big - 1/2",
      "Drumstick - 1",
      "Beans - 10 nos",
      "Cluster beans - 10 nos",
      "Mangoes - 1/2",
      "Carrot - 1",
      "Amaranth leaves - 1/2 bunch",
      "Garlic - 5 pods",
      "Cut Onion - 1/2 cup",
      "Chilli powder - 3 teaspoons",
      "Coconut Scrapings - 1 cup",
      "Cumin seeds - 1 Heap teaspoon"
    ],
    "steps": [
      "Wash and mix rice and dhal.Cook with 1/2 teaspoon of turmeric powder",
      "Then add all vegetables with 2 tablespoon of tamarind paste",
      "Meanwhile grind chilli powder, coconut scrapings, cumin seed, cut onion and garlic coarsely",
      "Now add cut greens, salt and ground masala",
      "When all the things are cooked.",
      "Remove from fire",
      "Now heat 1/4 cup of gingelly oil and add 2 tablespoon of urad dhal, 2 teaspoon of mustard and 3 nos red chilli",
      "When the seasoning turns golden color",
      "Add this to the mixed rice",
      "Fry 6 nos of onion vadagam in oil and make it into small bits and add with curry leaves",
      "Add this to the rice"
    ],
    "notes": []
  },
  {
    "id": "vathal-kuzhambu",
    "title": "Vathal Kuzhambu",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-04",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/vathal-kuzhambu.html",
    "ingredients": [
      "Tamarind - 1 tablespoon",
      "Cut onions - 3 tablespoons",
      "Curry leaves - 4 tablespoons",
      "Sundakkai vathal - 1 tablespoon",
      "Garlic - 20 pods",
      "Fenugreek - 1 teaspoon",
      "Gingelly oil - 5 table spoons"
    ],
    "steps": [
      "Mix tamarind with 3 cups of water",
      "Add salt to taste",
      "Heat 3 Tblsp of oil and add garlic,sundakkai vathal,fenugreek ,and fry to golden color",
      "Now add this to tamarind extract, and add 2 Tblsp of vathal kuzhambu powder",
      "Now grind cut onion and curry leaves to a fine paste.",
      "Add this to the gravy and allow the gravy to become thick",
      "When it is done heat 2 table spoons of oil and season with mustard seed and urad dhal"
    ],
    "notes": []
  },
  {
    "id": "masala-vadai",
    "title": "Masala Vadai",
    "foodGroup": "tiffin-breakfast",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-02",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/masala-vadai.html",
    "ingredients": [
      "Channa dhal - 1 Cup",
      "Greengram dhal -1/4 Cup",
      "Urud dhal -1 Teaspoon",
      "Red chilies - 7Nos",
      "Asafetida - 1/8Teaspoon",
      "Ginger - 1/2 Inch bit",
      "Coriander Leaves-and curry Leaves - 1Hand full",
      "Green chilies - 2Nos",
      "Cut onions - 1cup full",
      "Oil -for frying"
    ],
    "steps": [
      "Soak all dhals for 1hour",
      "Wash and grind all the dhals, chillies, ginger, asafetida and salt without adding water very coarsely",
      "Add cut onion,and finely cut curry and coriander leaves",
      "Do not add water for grinding",
      "Heat oil and take 1 lemonsize dough and press with your palm",
      "When oil is ready fry the vadais to golden colour",
      "You can take this with chutney or sauce",
      "After making mor kolambu you can also put some vadais in mor kolambu."
    ],
    "notes": []
  },
  {
    "id": "peerkangai-ribbed-gourd-chutney",
    "title": "Peerkangai (Ribbed Gourd) Chutney",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-02",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/peerkangai-ribbed-gourd-chutney.html",
    "ingredients": [
      "Peeled skin of the ribbed gourd - 4 cups",
      "Red chilli or green chilli - 6 nos",
      "Channa dhal - 2 tablespoon",
      "Urad dhal - 1 tablespoon",
      "Mustard seed - 1 teaspoon",
      "Asafoetida - 1 teaspoon",
      "Oil - 2 tablespoons",
      "Curry leaves - few",
      "Jaggery - 1/2 teaspoon (optional)",
      "Tamarind - 1 tablespoon",
      "Salt to taste"
    ],
    "steps": [
      "Roast the chilli, channa dhal, urad dhal and mustard seeds with asafoetida in little oil to golden color",
      "Saute the peel till it becomes soft",
      "Remove the chilli from the seasoning.",
      "Add tamarind, peel, salt and grind it coarsely",
      "Add channa dhal and the seasoning",
      "Grind all ingridients coarsely",
      "Jaggery can be added while grinding if you wish",
      "This chutney should not be watery.",
      "It should be thick"
    ],
    "notes": [
      "Note: Peeled Raddish, carrot,cabbage, chow chow vegetables can be used in the place of ribbed gourd."
    ]
  },
  {
    "id": "peerkangai-kootu-ribbed-gourd",
    "title": "Peerkangai Kootu (Ribbed Gourd)",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-01",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/peerkangai-kootu-ribbed-gourd.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgamb1wWmwYKiBIbkeRIimIB2FSL5g0zWIHj3LM6KYJW0986vN5pC-IP9HgibcjydHjJAiOVtWrkpJYZR28NxPkeVfZOP1KqYW6ROZH9vhTUcHlUCwEI5wBdskfUSH_3x3UV-EQbOVmfYs/s1600/ribbedgourd+kootu.JPG"
    ],
    "ingredients": [
      "Ribbed gourd - 2 nos",
      "Moong Dhal - 2 tablespoons",
      "Green chilli - 2",
      "Jeera - 1 teaspoon",
      "Cococnut scraping - 2 tablespoons",
      "Salt to taste",
      "Turmeric powder -1/2 teaspoon",
      "Onion - 1 inch piece",
      "Urad dhal - 2 teaspoon",
      "Mustard - 1 teaspoon",
      "Oil - 1 tablespoon"
    ],
    "steps": [
      "Pressure cook dhal & cut ribbed gourd with salt, turmeric powder",
      "Then grind the coconut, chilli, jeera and onion to paste (coarsely)",
      "Add this mixture to the cooked vegetable and add 1/2 cup of water and allow it to simmer for 3 to 4 minutes",
      "Season it and remove from fire",
      "Garnish with curry leaves and serve hot"
    ],
    "notes": []
  },
  {
    "id": "chettinad-kozhambu",
    "title": "Chettinad Kozhambu",
    "foodGroup": "sidedishes-gravies",
    "tags": [
      "Tirunelveli Classic"
    ],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-01",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/chettinad-kozhambu.html",
    "ingredients": [
      "Tamarind - 3 tablespoons",
      "Red Chilli powder - 2 teaspoons",
      "Dhania powder (Coriander seeds) - 1 teaspoon",
      "Jeera powder - 1/2 teaspoon",
      "Pepper powder - 1 teaspoon",
      "Turmeric powder - 1/2 teaspoon",
      "Oil - 2 tablespoon",
      "Mustaard - 1 teaspoon",
      "Urad dhal - 2 teaspoon",
      "Curry leaves - few",
      "Tomato - 2 small cut",
      "Small brinjal - 4 cut into four",
      "Salt to taste, onion - 1/2 cut to 1 inch pieces"
    ],
    "steps": [
      "Sautee onion, brinjal, tomators till onion becomes transparent",
      "Then add all the powders and stir for 5 minutes",
      "Add salt, tamarind and 2 glasses of water and simmer for 10 minutes",
      "Season with oil, urad dhal, mustard and curry leaves and add to gravy",
      "Remove from fire"
    ],
    "notes": [
      "Cooking time - 30 minutes. Serving size - 4 servings"
    ]
  },
  {
    "id": "tomato-gotsu",
    "title": "Tomato Gotsu",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-01",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/tomato-gotsu.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiS8v3WRZwqObOp6wi-woze41WdgzYVt_2pR8HV7KDdYzAdPn2MxA8zzPy_Uvtxj7ikuB_1Exbl86WxI8znftjjNTEzMaxPhyjAR1TVBocbf97gO31sVsXvr8rFS4Pyyu2ZdHVcG-sNgGY/s1600/tomato+chutney.JPG"
    ],
    "ingredients": [
      "Tomatoes - 4 medium",
      "Onion - 1/2 finely chopped",
      "Green Chilli - 2",
      "Urad dhal - 2 teaspoon",
      "Mustard - 1 teaspoon",
      "Asafoetida - 1/2 teaspoon",
      "Turmeric powder - 1/2 teaspoon",
      "Oil - 2 tablespoon",
      "Sambar Powder - 1 teaspoon",
      "Salt - to taste",
      "Coriander leaves"
    ],
    "steps": [
      "Microwave the tomatoes till tender",
      "Saute chilli and onions with little oil.",
      "Peel off the tomato skin and add the sauteed onions and grind it for 2 minutes",
      "Remove and add 2 glasses of water",
      "Boil this with salt, turmeric powder, sambar powder and asafoetida for five minutes",
      "Season it with oil, mustard and urad dhal",
      "Garnish with chopped corriander leaves"
    ],
    "notes": [
      "Cooking Time 15-20 minutes. Serving size - 4 servings"
    ]
  },
  {
    "id": "brinjal-gotsu",
    "title": "Brinjal Gotsu",
    "foodGroup": "chutneys-thovayals",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-07-01",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/07/brinjal-goutsu.html",
    "ingredients": [
      "Brinjal -1",
      "Onion(finely chopped) -1/2",
      "Salt-To Taste",
      "Red Chilie-3",
      "Greenchile-2",
      "Oil-1 Table spoon",
      "Mustard=1Teaspoon",
      "Urad Dhal-1/2 Teaspoon",
      "Asafoedita-1/2 Teaspoon",
      "Curryleaves-For seasoning",
      "Tamarind-2Tablespoon",
      "Turmeric Powder-1/2 Teaspoon"
    ],
    "steps": [
      "· Spread little oil over the Brinjal and microwave it for 5 minutes.",
      "· Heat 1Teaspoon of oil and add Red chilies, green chilies, and cut onions and sauté for 7 minutes.",
      "· Add this to microwaved Brinjal and blend it for 2 minutes.",
      "· Cook this with 2 Tablespoon of Tamarind, Salt and Turmeric powder and 2 glasses of water.",
      "· Allow this mixture to boil for 5 minutes and remove this from fire.",
      "· Heat rest of the oil and add the mustard and Urad dhal, asafetida, curry leaves.",
      "· Transfer the seasoning to the Gravy and serve this with Idli,Dosa and Pongal"
    ],
    "notes": [
      "Total cooking time is about 15 minutes. Serving size -4"
    ]
  },
  {
    "id": "parangikai-yellow-pumpkin-kootu",
    "title": "Parangikai (Yellow Pumpkin) Kootu",
    "foodGroup": "sidedishes-gravies",
    "tags": [],
    "contributor": "Kanthi Pichaiah",
    "published": "2011-06-30",
    "sourceUrl": "https://kanthirecipes.blogspot.com/2011/06/parangikai-yellow-pumpkin-kootu.html",
    "images": [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEifv0KY1GosAMMik6FGfcACxZ8l4B5s3DARkmNCgRPafYNXKQ-9ax8xEunDXMiQtN-9Th_xX4DR7iKviDgP3uysbOE1ejHS1SGOjwlcJuJWEnKtmzukYS9IIDpsiffCAJnfHOZYrZHxU3o/s1600/yellowpumpkin+koottu.JPG"
    ],
    "ingredients": [
      "Yellow Pumpkin - 1/2 kg",
      "Channa dhal - 2 tablespoon (Soaked already for 2 hours)",
      "Green chillies - 2 medium",
      "Coconut scrapings - 2 tablespoon",
      "Jeera - 1 teaspoon",
      "Onion - 1 inch bit",
      "Turmeric powder - 1/2 teaspoon",
      "Salt - To taste",
      "Jaggery - 1 teaspoon (optional)",
      "Curry leaves - few pieces",
      "Urad dhal - 2 Teaspoon",
      "Mustard - 3/4 Teaspoon",
      "Oil - 1 Tablespoon",
      "Milk - 4 Tablespoon"
    ],
    "steps": [
      "Wash pumpkin and channa dhal.Add salt, turmeric powder and keep it in the cooker for 5 minutes",
      "Grind Coconut, Jeera, Green chilli, Onion to a paste and add to the cooked vegetable",
      "Allow it to boil for 3 minutes",
      "Heat oil and season with mustard and urad dhal, curry leaves.",
      "After removing from the fire, you can add milk (optional)",
      "For dhoodi Kootu use moong dhal instead of channa dhal (same measurement)"
    ],
    "notes": [
      "Cooking time is 15 minutes with 2 hours to soak the dhal (lentil). Serving size - 4 servings",
      "Note: The above recipe can be used for Ashgourd (white pumpkin) kootu."
    ]
  }
];
