export const ANIMALS = [
  { word: "babakoto", english: "indri", clue: "I am the largest living lemur and my song carries through the forest." },
  { word: "sifaka", english: "sifaka", clue: "I am a lemur that seems to dance sideways when I cross open ground." },
  { word: "fosa", english: "fossa", clue: "I am a cat-like hunter and the main predator of lemurs." },
  { word: "aiay", english: "aye-aye", clue: "I am a night lemur that taps on wood to find grubs." },
  { word: "trandraka", english: "common tenrec", clue: "I am a small tailless mammal that digs for insects and can have huge litters." },
  { word: "tanalahy", english: "chameleon", clue: "My eyes move separately and my skin changes color." },
  { word: "omby", english: "zebu", clue: "I am the humped cattle at the heart of rural life." },
  { word: "sokatra", english: "tortoise", clue: "I carry my house on my back and walk very slowly." },
  { word: "voay", english: "crocodile", clue: "I wait in rivers and lakes with only my eyes above the water." },
  { word: "trozona", english: "whale", clue: "My humpback family visits the waters of Nosy Boraha." },
  { word: "vontsira", english: "ring-tailed mongoose", clue: "I am a small reddish forest carnivore with a striped tail." },
  { word: "maki", english: "ring-tailed lemur", clue: "I am the lemur with a black and white ringed tail." },
];

export const PLACES = [
  { word: "antananarivo", clue: "the capital city" },
  { word: "toamasina", clue: "the main seaport on the east coast" },
  { word: "antsirabe", clue: "the highland city famous for its rickshaws" },
  { word: "mahajanga", clue: "the western port with a giant baobab on the seafront" },
  { word: "toliara", clue: "the main city of the southwest" },
  { word: "antsiranana", clue: "the northern city on a huge bay" },
  { word: "fianarantsoa", clue: "the highland city surrounded by vineyards and tea" },
  { word: "morondava", clue: "the town near the Avenue of the Baobabs" },
  { word: "isalo", clue: "the national park of sandstone canyons" },
  { word: "bemaraha", clue: "the reserve of sharp limestone tsingy" },
  { word: "andasibe", clue: "the eastern forest village known for indris" },
  { word: "nosybe", clue: "the well-known tourist island in the northwest" },
];

export const CULTURE = [
  { word: "ariary", clue: "the national currency" },
  { word: "lamba", clue: "the traditional woven cloth" },
  { word: "valiha", clue: "the bamboo tube zither" },
  { word: "ravinala", clue: "the traveller's tree" },
  { word: "lavanila", clue: "the fragrant pod that is a famous export" },
  { word: "romazava", clue: "the meat and leafy greens stew often called the national dish" },
  { word: "ravitoto", clue: "the dish made of pounded cassava leaves" },
  { word: "famadihana", clue: "the ceremony known as the turning of the bones" },
  { word: "hiragasy", clue: "the performance mixing song, dance and speeches" },
  { word: "fanorona", clue: "the traditional strategy board game" },
  { word: "salegy", clue: "the fast dance music from the north and west" },
  { word: "rova", clue: "a royal palace compound" },
];

export const VOCABULARY = [
  ["hello", "salama"], ["thank you", "misaotra"], ["goodbye", "veloma"], ["good", "tsara"],
  ["water", "rano"], ["rice", "vary"], ["house", "trano"], ["dog", "alika"], ["cat", "saka"],
  ["chicken", "akoho"], ["bird", "vorona"], ["sun", "masoandro"], ["moon", "volana"], ["star", "kintana"],
  ["one", "iray"], ["two", "roa"], ["three", "telo"], ["four", "efatra"], ["five", "dimy"],
  ["six", "enina"], ["seven", "fito"], ["eight", "valo"], ["nine", "sivy"], ["ten", "folo"],
  ["red", "mena"], ["white", "fotsy"], ["green", "maitso"], ["black", "mainty"], ["blue", "manga"], ["yellow", "mavo"],
].map(([english, word]) => ({ english, word }));
