import heroFeastImg from '../assets/images/hero_south_indian_feast_1797308988947.jpg';
import tiffinImg from '../assets/images/tiffin_dosai_idli_1797308989324.jpg';
import podisImg from '../assets/images/podis_spices_jars_1797308989047.jpg';
import snacksImg from '../assets/images/snacks_murukku_vadai_1797308988766.jpg';
import dessertsImg from '../assets/images/desserts_payasam_halva_1797308989378.jpg';
import type { FoodGroupId } from './recipes';

export const HERO_IMAGE = heroFeastImg;

export const FOOD_GROUP_IMAGES: Partial<Record<FoodGroupId, { src: string; alt: string }>> = {
  'sidedishes-gravies': {
    src: heroFeastImg,
    alt: 'Traditional South Indian brass vessel of vegetable sodhi with steamed rice and spices',
  },
  'tiffin-breakfast': {
    src: tiffinImg,
    alt: 'Crispy golden dosai and steamed idli served with coconut chutney and spiced podi',
  },
  'podis-pickles': {
    src: podisImg,
    alt: 'Glass jars of homemade spice powders, red chillies, sesame seeds, and mango thokku',
  },
  'snacks-savories': {
    src: snacksImg,
    alt: 'Crispy golden urad dhal vadai and spiral murukku arranged with fresh curry leaves',
  },
  'sweets-desserts': {
    src: dessertsImg,
    alt: 'Brass bowl of paal payasam with roasted cashews alongside coconut cashew burfi',
  },
};
