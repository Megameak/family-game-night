// ---------- Things you can edit: names, prompts, game list ----------
const HORSES=['Glue Factory Reject','Usain Colt','Neigh Sayer','Hoof Hearted','Maple Stirrup','Sir Trots-a-Lot','Gravy Train','Late For Tea','Pony Soprano','Mane Character','Buttered Toast','Wi-Fi Dropout','Al Capony','Long Face','Biscuit Thief','Grandma\'s Scooter','Dad\'s Back Pain','Nap Time','Forrest Jump','Lord of the Reins','Questionable Kebab','Spaghetti Legs','Hay Fever','Two Left Hooves'];
const SUMOS=['Big Dumpling','Mount Fudgie','Thunder Noodle','The Wobbling Wall','Soy Ferocious','Tsunami Tummy','Captain Custard','Rice Rice Baby','Grand Slam Gran','The Polite Boulder','Wasabi Wallop','Teriyaki Titan','Sleepy Volcano','Baron von Belly','Miso Hungry','The Gentle Fridge'];
const SNACKS=['Ate 14 pancakes','Skipped breakfast','Had a power nap','Lost a sock','Undefeated at hugs','Afraid of pigeons','Trained by a nan','Very loud stomp','Slipped on a grape','Has a lucky spoon'];
const METHODS=['Push out','Big throw','Belly bump','Slap down'];
// "What people see | words to find, with alternatives after commas | second word"
const PROMPTS=`A penguin on a skateboard|penguin|skateboard,skate,skating
A cow doing ballet|cow|ballet,ballerina,dancing,dance,dancer
A giraffe stuck in a lift|giraffe|lift,elevator
A cat driving a taxi|cat,kitten|taxi,cab,car
A shark eating spaghetti|shark|spaghetti,pasta,noodles
A potato at the gym|potato,spud|gym,weights,weightlifting,exercise
A snail with a jetpack|snail|jetpack,rocket
A dinosaur in the bath|dinosaur,dino,trex|bath,bathtub,tub
A sheep getting a haircut|sheep,lamb|haircut,hair,barber,hairdresser,shave
An octopus playing drums|octopus,squid|drums,drum,drummer,drumming
A banana in sunglasses|banana|sunglasses,glasses,shades
A chicken crossing the road|chicken,hen|road,street,crossing
A hedgehog popping balloons|hedgehog,porcupine|balloon,balloons
A llama in high heels|llama,alpaca|heels,shoes
A toilet with wings|toilet,loo|wings,flying,fly
A grumpy cactus|cactus|grumpy,angry,cross,mad
A dog delivering pizza|dog,puppy|pizza
A monkey on the phone|monkey,ape,gorilla,chimp|phone,telephone,mobile
A pig in a hot air balloon|pig|balloon,hotairballoon
A sausage wearing a tie|sausage,hotdog|tie
A crocodile at the dentist|crocodile,alligator,croc|dentist,teeth,tooth
A frog on a trampoline|frog,toad|trampoline
A unicorn doing the ironing|unicorn|ironing,iron
An elephant on a tiny bike|elephant|bike,bicycle,cycling
A duck in wellies|duck|wellies,boots,wellingtons,welly
A sumo wrestler on a swing|sumo,wrestler|swing,swinging
A horse eating ice cream|horse,pony|icecream
A ghost hoovering|ghost|hoovering,hoover,vacuum,vacuuming
A vampire with a lollipop|vampire,dracula|lollipop,lolly
A robot walking a goldfish|robot|goldfish,fish
A teapot with muscles|teapot,kettle|muscles,muscle,strong
A pirate lost in a supermarket|pirate|supermarket,shop,shopping,trolley
A spider in tap shoes|spider|shoes,tap,dancing
A bear in a hammock|bear|hammock
A rabbit in a rocket|rabbit,bunny|rocket,spaceship,space
A wizard making toast|wizard|toast,toaster
A snowman on the beach|snowman|beach,seaside,sand
An angry sandwich|sandwich|angry,grumpy,mad,cross
A mermaid on a bus|mermaid|bus
A kangaroo with a suitcase|kangaroo|suitcase,luggage,bag
A mouse lifting weights|mouse,rat|weights,weight,gym,weightlifting
A crab playing the piano|crab,lobster|piano,keyboard
A flamingo playing football|flamingo|football,soccer
A baby riding a tortoise|baby|tortoise,turtle
A toothbrush on a date|toothbrush|date,dating,dinner,restaurant,love
A knight on a pogo stick|knight|pogo,pogostick
A hamster in a sports car|hamster|car,sportscar
An alien having a picnic|alien|picnic
A carrot running away|carrot|running,run,escaping
An egg skydiving|egg|skydiving,parachute,skydive,parachuting
A hippo in a tutu|hippo,hippopotamus|tutu,ballet,ballerina
A walrus brushing its teeth|walrus|toothbrush,teeth,brushing
A cat stuck in a trumpet|cat,kitten|trumpet
A goat on a roof|goat|roof,house
A bee with a sword|bee,wasp|sword,fencing
A haunted sock|sock|haunted,ghost,spooky
A cheese on the moon|cheese|moon
A zombie at the disco|zombie|disco,dancing,dance,club
A pineapple playing guitar|pineapple|guitar
An owl reading the news|owl|newspaper,news,paper,reading
A whale in a swimming pool|whale|pool,swimmingpool
A moose on roller skates|moose,reindeer,deer|rollerskates,skates,skating,rollerskating
A worm wearing a top hat|worm|hat,tophat
A chef chasing a lobster|chef,cook|lobster,crab
A squirrel robbing a bank|squirrel|bank,robbing,robber
A dragon blowing out birthday candles|dragon|candles,candle,birthday,cake
A camel on a surfboard|camel|surfboard,surfing,surf
A nervous turkey|turkey|nervous,scared,worried,anxious
A sofa running a marathon|sofa,couch|marathon,running,race
A panda painting a fence|panda|fence,painting
A lion with a blow dryer|lion|hairdryer,blowdryer,dryer
A fish riding a bicycle|fish|bicycle,bike,cycling
A burger with a moustache|burger,hamburger|moustache,mustache
A cloud crying|cloud|crying,sad,tears,rain
A sloth in a race|sloth|race,racing,running
A bat hanging washing|bat|washing,laundry,clothes
A parrot on a pirate ship|parrot|ship,pirate,boat
A caveman with a laptop|caveman|laptop,computer
A seal juggling|seal,sealion|juggling,juggle,juggler
A tree getting a hug|tree|hug,hugging,cuddle
A queen on a slide|queen|slide
A broccoli superhero|broccoli|superhero,hero,cape,superman
A zebra playing chess|zebra|chess
A slug on a water slide|slug,snail|slide,waterslide
A rubber duck army|duck,rubberduck|army,soldiers,soldier
A koala stuck in a jumper|koala|jumper,sweater
A cupcake boxing|cupcake,cake,muffin|boxing,boxer,fighting
A peacock taking a selfie|peacock|selfie,photo,phone`.split('\n').map(l=>{const [t,...k]=l.split('|');return{t,k:k.map(x=>x.split(','))}});
// Quiz: the first answer is the right one (the game shuffles them)
const QUIZ=`How many legs does a spider have?|8|6|10|12
Which planet is closest to the Sun?|Mercury|Venus|Mars|Earth
What is the largest animal alive today?|Blue whale|African elephant|Whale shark|Giraffe
What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth
How many sides does a hexagon have?|6|5|7|8
Which fruit is dried to make a raisin?|Grape|Plum|Date|Fig
What do bees collect to make honey?|Nectar|Dew|Sap|Seeds
What is the tallest animal in the world?|Giraffe|Elephant|Ostrich|Camel
Who painted the Mona Lisa?|Leonardo da Vinci|Vincent van Gogh|Pablo Picasso|Claude Monet
Which country gave the Statue of Liberty to the USA?|France|Italy|Spain|Greece
How many strings does a standard violin have?|4|6|5|8
What is the main ingredient in guacamole?|Avocado|Cucumber|Peas|Lime
Which ocean is the biggest?|Pacific|Atlantic|Indian|Arctic
What is a baby kangaroo called?|Joey|Cub|Kit|Pup
How many players does a football team have on the pitch, in soccer?|11|10|9|12
Which metal is liquid at room temperature?|Mercury|Silver|Tin|Lead
What is frozen water called?|Ice|Steam|Mist|Dew
Which country is shaped like a boot?|Italy|Portugal|Norway|Japan
What colour do you get by mixing blue and yellow paint?|Green|Purple|Orange|Brown
How many minutes are in two hours?|120|100|140|160
Which bird can fly backwards?|Hummingbird|Owl|Pigeon|Eagle
What is the largest planet in our solar system?|Jupiter|Saturn|Neptune|Earth
In which country would you find the pyramids of Giza?|Egypt|Mexico|Peru|Sudan
Which is the fastest land animal?|Cheetah|Lion|Horse|Greyhound
How many colours are in a rainbow, traditionally?|7|6|8|5
What do caterpillars turn into?|Butterflies or moths|Beetles|Bees|Worms
Who wrote Romeo and Juliet?|William Shakespeare|Charles Dickens|Jane Austen|Roald Dahl
Which sport uses a shuttlecock?|Badminton|Tennis|Squash|Hockey
What is the hardest natural substance commonly found on Earth?|Diamond|Gold|Iron|Marble
How many hearts does an octopus have?|3|1|2|8
Which country does sushi come from?|Japan|Thailand|India|Brazil
What is the longest bone in the human body?|Thigh bone|Shin bone|Upper arm bone|Collarbone
Which chess piece can only move diagonally?|Bishop|Rook|Knight|King
What is the capital of Canada?|Ottawa|Toronto|Vancouver|Montreal
How many teeth does an adult human usually have, with wisdom teeth?|32|28|30|36
Which gas do plants take in from the air to make food?|Carbon dioxide|Oxygen|Helium|Hydrogen
What are baby goats called?|Kids|Lambs|Calves|Foals
Which instrument has 88 keys?|Piano|Accordion|Trumpet|Harp
What is the smallest prime number?|2|1|3|0
Which nut is used to make marzipan?|Almond|Walnut|Peanut|Cashew
In the nursery rhyme, who fell off a wall?|Humpty Dumpty|Jack|Little Bo Peep|Georgie Porgie
Which planet is famous for its big, bright rings?|Saturn|Mars|Venus|Mercury
How many wheels does a unicycle have?|1|2|3|4
What language is mostly spoken in Brazil?|Portuguese|Spanish|French|Italian
Which animal is known as the ship of the desert?|Camel|Donkey|Lizard|Horse
What is the freezing point of water in Celsius?|0|10|32|-10
Which pasta has a name meaning "little worms"?|Vermicelli|Penne|Farfalle|Ravioli
How many squares are on a chessboard, counting only the small ones?|64|49|81|100
Which country has a maple leaf on its flag?|Canada|Finland|Ireland|Austria
What does a thermometer measure?|Temperature|Weight|Speed|Time`.split('\n').map(l=>{const[q,...o]=l.split('|');return{q,o}});
// True or false: T or F, the claim, then what to say afterwards
const FACTS=`T|Wombats do cube-shaped poos.|They really do, and nobody knows whether they are proud of it.
F|Goldfish only remember things for three seconds.|They can remember things for months.
T|To a botanist, a banana is a berry.|Strawberries, oddly, are not.
F|Bulls get angry because they see red.|They can't see red well. It's the waving that annoys them.
T|A group of flamingos is called a flamboyance.|Quite right too.
F|Lightning never strikes the same place twice.|Tall buildings get hit again and again.
T|Scotland's national animal is the unicorn.|It has been a Scottish symbol for centuries.
F|Wild penguins live at the North Pole.|Almost all of them live south of the equator.
T|A day on Venus is longer than its year.|It spins very, very slowly.
F|People only use ten percent of their brains.|You use all of it, even when it doesn't look that way.
T|Sea otters sometimes hold paws while they sleep.|It helps stop them drifting apart.
F|Ostriches bury their heads in the sand when they are scared.|They lower their heads to turn their eggs.
T|The Eiffel Tower gets slightly taller in hot weather.|The metal expands in the heat.
F|Mount Everest is in Africa.|It is in Asia, on the border of Nepal and China.
T|Polar bears have black skin.|It is hidden under all that fur.
T|An ostrich's eye is bigger than its brain.|That explains a lot.
F|Bats are blind.|They can all see.
T|Koalas have fingerprints.|They look a lot like ours.
T|Butterflies can taste with their feet.|Imagine that at a picnic.
F|A camel's hump is full of water.|It is mostly fat.
T|There were sharks on Earth before there were trees.|By tens of millions of years.
F|Sound travels faster than light.|That's why you see lightning before you hear thunder.
T|The dot on the letter i is called a tittle.|Now you know.
T|Male seahorses give birth to the babies.|The dads carry the eggs in a pouch.
F|Dogs can only see in black and white.|They see blues and yellows.
F|The Statue of Liberty was a gift from Italy.|It came from France.
F|Adults have more bones than babies.|Babies have more. Some join together as they grow.
T|Giraffes and humans have the same number of neck bones.|Seven each. Theirs are just enormous.
F|The UK is bigger than Australia.|Australia is about thirty times bigger.
T|Crocodiles can't stick out their tongues.|So being rude is out of the question.
F|To a botanist, a tomato is a vegetable, not a fruit.|It is a fruit. Please keep it out of fruit salad.
T|Carrots can be purple.|Purple ones have been grown for centuries.
F|The Sun goes around the Earth.|It's the other way round.
T|Some earthquakes happen on the Moon, and are called moonquakes.|Astronauts left instruments that measured them.
F|You can see the Great Wall of China from the Moon with your own eyes.|It is far too narrow.
T|Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid.|The pyramid was already about 2,500 years old.`.split('\n').map(l=>{const[t,q,w]=l.split('|');return{t:t=='T',q,w}});
const FILMS=`🦁👑|The Lion King
🚢🧊💔|Titanic
👸❄️⛄|Frozen
🐠🔍🌊|Finding Nemo
🦖🌴🚙|Jurassic Park
🕷️🧑🏙️|Spider-Man
🧙‍♂️💍🌋|The Lord of the Rings
👻🚫🚓|Ghostbusters
🐀👨‍🍳🍝|Ratatouille
🎈🏠👴|Up
🤠🚀🐷|Toy Story
🏴‍☠️🦜🌊|Pirates of the Caribbean
🦈🏖️😱|Jaws
👽🚲🌕|E.T.
🍫🏭🎫|Charlie and the Chocolate Factory
🐼🥋🍜|Kung Fu Panda
🧜‍♀️🐟🎶|The Little Mermaid
👠🎃🕛|Cinderella
🍎👸😴|Snow White
🌹👹👸|Beauty and the Beast
🧞‍♂️🐒🕌|Aladdin
🏠👦😱🎄|Home Alone
🚗⚡⏰|Back to the Future
🦇🌃🦸|Batman
🐧💃❄️|Happy Feet
👹🧅🐴|Shrek
⚡👓🧹|Harry Potter
🐷🕸️🕷️|Charlotte's Web
🤖🌱🚀|WALL-E
🎃💀🎄|The Nightmare Before Christmas
🐕⚫⚪🧥|101 Dalmatians
🌪️👠🦁|The Wizard of Oz
☂️👩🎶|Mary Poppins
🍌👓💛|Minions
🐻🎩🚂|Paddington
👩‍🦰🏹🐻|Brave
🎸💀🌺|Coco
👨‍🚀🥔🔴|The Martian
🦍🏙️✈️|King Kong
😀😢😡🧠|Inside Out`.split('\n').map(l=>l.split('|'));
const JUMBLE={Animal:'elephant giraffe penguin octopus crocodile hedgehog kangaroo squirrel dolphin gorilla hamster flamingo',Food:'spaghetti pancake sausage broccoli chocolate sandwich pineapple popcorn pudding mushroom biscuit noodles','Around the house':'blanket toothbrush cushion kettle bathroom curtains doorbell umbrella fridge wardrobe',Job:'dentist astronaut plumber scientist detective gardener magician firefighter',Holiday:'suitcase sandcastle passport aeroplane sunglasses campfire swimming postcard'};
const WORDS=Object.entries(JUMBLE).flatMap(([c,w])=>w.split(' ').map(x=>({c,w:x})));
const THINGS='🍎 🎩 🚲 🧀 🎸 🌵 🐸 🔑 🍕 ⚽ 🕯️ 🧦 🚀 📷 🎈 🥕 🐙 ☂️ 🍩 🔔 🎁 🦆 🪑 ✂️ 🧸 🍌 🐝 📚 🥄 🎺 👑 🍉 🐌 💡 🥚 🛴'.split(' ');
const GAMES={
 kart:{n:'Kart Chaos',min:1,pad:1,s:'Race, drift and throw chickens.'},
 smash:{n:'Sumo Smash',min:1,pad:1,s:'Shove everyone out of the ring.'},
 derby:{n:'Gallop Derby',min:1,pad:1,s:'Tap fast and jump the fences.'},
 quiz:{n:'Quick Quiz',min:1,q:1,s:'Four answers. One is right.'},
 tf:{n:'True or False',min:1,q:1,s:'Strange facts and sneaky fibs.'},
 films:{n:'Emoji Films',min:1,q:1,s:'Name the film from the emojis.'},
 count:{n:'Chicken Count',min:1,q:1,s:'How many chickens ran past?'},
 missing:{n:"What's Missing?",min:1,q:1,s:'Remember the tray. One thing goes.'},
 jumble:{n:'Word Jumble',min:1,q:1,s:'Unscramble the letters.'},
 horses:{n:'Horse Racing',min:1,q:1,race:1,s:'Pick the winner and cheer.'},
 sumo:{n:'Sumo Showdown',min:1,q:1,race:1,s:'Pick who wins, and how.'},
 lie:{n:'Would I Lie to You?',min:2,s:'One truth, one lie. Who is fibbing?'},
 doodle:{n:'Doodle Detective',min:2,s:'Draw your secret. Others guess.'},
 bluff:{n:'Fake Masterpiece',min:3,s:'Spot the real title.'}};
const COLS=['#e8432e','#1c8f8a','#6b3fa0','#e77d11','#2467c9','#d13b85','#5b8c1f','#8a4b2a','#20304f','#b3202c','#0f7f55','#8b6a00'];
const PENS=['#231a3a','#e8432e','#f58a1f','#ffd02e','#3f9b3a','#2a7de1','#8a4fc4','#f49ac1','#8a5a34','#ffffff'];
