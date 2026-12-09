export const ANIMALS = [
  { word: "indri", clue: "I am the largest living lemur and my song carries through the forest." },
  { word: "sifaka", clue: "I am a lemur that seems to dance sideways when I cross open ground." },
  { word: "fossa", clue: "I am a cat-like hunter and the main predator of lemurs." },
  { word: "ayeaye", clue: "I am a night lemur that taps on wood to find grubs." },
  { word: "tenrec", clue: "I am a small mammal and some of my cousins look like hedgehogs." },
  { word: "chameleon", clue: "My eyes move separately and my skin changes color." },
  { word: "zebu", clue: "I am the humped cattle at the heart of rural life." },
  { word: "tortoise", clue: "My radiated cousin carries yellow star patterns on a dome." },
  { word: "gecko", clue: "My leaf-tailed cousin disappears against bark." },
  { word: "whale", clue: "My humpback family visits the waters of Sainte Marie." },
  { word: "vontsira", clue: "I am the Malagasy name of a ring-tailed forest carnivore." },
  { word: "lemur", clue: "My whole family lives wild only on this island and nearby." },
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
  { word: "ravinala", clue: "the Malagasy name of the traveller's tree" },
  { word: "vanilla", clue: "the fragrant pod that is a famous export" },
  { word: "romazava", clue: "the meat and leafy greens stew often called the national dish" },
  { word: "ravitoto", clue: "the dish made of pounded cassava leaves" },
  { word: "famadihana", clue: "the ceremony known as the turning of the bones" },
  { word: "hiragasy", clue: "the performance mixing song, dance and speeches" },
  { word: "fanorona", clue: "the traditional strategy board game" },
  { word: "salegy", clue: "the fast dance music from the north and west" },
  { word: "rova", clue: "the Malagasy word for a royal palace compound" },
];

export const VOCABULARY = [
  ["hello", "salama"], ["thank you", "misaotra"], ["goodbye", "veloma"], ["good", "tsara"],
  ["water", "rano"], ["rice", "vary"], ["house", "trano"], ["dog", "alika"], ["cat", "saka"],
  ["chicken", "akoho"], ["bird", "vorona"], ["sun", "masoandro"], ["moon", "volana"], ["star", "kintana"],
  ["one", "iray"], ["two", "roa"], ["three", "telo"], ["four", "efatra"], ["five", "dimy"],
  ["six", "enina"], ["seven", "fito"], ["eight", "valo"], ["nine", "sivy"], ["ten", "folo"],
  ["red", "mena"], ["white", "fotsy"], ["green", "maitso"], ["black", "mainty"], ["blue", "manga"], ["yellow", "mavo"],
].map(([english, word]) => ({ english, word }));
