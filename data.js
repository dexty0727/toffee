/* All the learning content. Edit words, rhymes and questions here. */
const ABC = [
 ['A','apple','🍎'],['B','ball','⚽'],['C','cat','🐱'],['D','dog','🐶'],['E','elephant','🐘'],['F','fish','🐟'],
 ['G','grapes','🍇'],['H','hat','🎩'],['I','ice cream','🍦'],['J','juice','🧃'],['K','kite','🪁'],['L','lion','🦁'],
 ['M','moon','🌙'],['N','nest','🪺'],['O','orange','🍊'],['P','penguin','🐧'],['Q','queen','👸'],['R','rainbow','🌈'],
 ['S','sun','☀️'],['T','train','🚂'],['U','umbrella','☂️'],['V','violin','🎻'],['W','whale','🐳'],['X','fox','🦊'],
 ['Y','yo-yo','🪀'],['Z','zebra','🦓']];

const NUM = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen',
 'fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];

/* one thing to count for each number: [picture, one, many] */
const COUNT = [['🦆','duck','ducks'],['🍓','strawberry','strawberries'],['🚗','car','cars'],['🎈','balloon','balloons'],
 ['🐞','ladybird','ladybirds'],['🍪','cookie','cookies'],['🐟','fish','fish'],['🌼','flower','flowers'],['⚽','ball','balls'],['🦋','butterfly','butterflies']];

const COLOURS = [['red','#E5322D','a strawberry','🍓'],['orange','#FF8A1F','a carrot','🥕'],['yellow','#FFD21F','a banana','🍌'],
 ['green','#2FA84F','a frog','🐸'],['blue','#2478E5','a whale','🐳'],['purple','#8344C9','grapes','🍇'],['pink','#FF7FB5','a flower','🌸'],
 ['brown','#8A5230','a teddy bear','🧸'],['black','#26222B','a top hat','🎩'],['white','#FFFFFF','a snowman','⛄']];

const SHAPES = [
 ['circle','Round and round, no corners at all!','<circle cx="50" cy="50" r="42"/>'],
 ['square','Four sides, all the same!','<rect x="10" y="10" width="80" height="80" rx="4"/>'],
 ['triangle','Three sides and three corners!','<path d="M50 9 94 88H6z"/>'],
 ['rectangle','Two long sides and two short sides!','<rect x="4" y="24" width="92" height="52" rx="4"/>'],
 ['star','Twinkly and pointy!','<path d="M50 5l13 30 33 4-25 22 7 33-28-17-28 17 7-33L4 39l33-4z"/>'],
 ['heart','A heart means love!','<path d="M50 90C10 60 4 42 8 28 14 8 40 8 50 28 60 8 86 8 92 28 96 42 90 60 50 90z"/>'],
 ['oval','Like an egg!','<ellipse cx="50" cy="50" rx="46" ry="30"/>'],
 ['diamond','Like a kite in the sky!','<path d="M50 5 86 50 50 95 14 50z"/>']];

const ANIMALS = [['cow','moo','🐮'],['duck','quack quack','🦆'],['lion','roar','🦁'],['cat','meow','🐱'],['sheep','baa','🐑'],
 ['pig','oink oink','🐷'],['frog','ribbit','🐸'],['bee','buzz','🐝'],['owl','hoot hoot','🦉'],['rooster','cock-a-doodle-doo','🐓'],
 ['horse','neigh','🐴'],['snake','hisss','🐍']];

/* things for "What is this?" */
const THINGS = [['car','🚗'],['banana','🍌'],['tree','🌳'],['house','🏠'],['book','📖'],['shoe','👟'],['bus','🚌'],['flower','🌻'],
 ['airplane','✈️'],['boat','⛵'],['egg','🥚'],['chair','🪑'],['bicycle','🚲'],['clock','⏰'],['cake','🎂'],['star','⭐'],['key','🔑'],
 ['monkey','🐵'],['rabbit','🐰'],['elephant','🐘'],['penguin','🐧'],['bear','🐻'],['butterfly','🦋'],['turtle','🐢'],['guitar','🎸'],['spoon','🥄']];

/* everyday questions: question, right answers, wrong answers */
const FACTS = [
 ['Which one can fly?',[['bird','🐦'],['airplane','✈️'],['butterfly','🦋']],[['car','🚗'],['fish','🐟'],['house','🏠'],['turtle','🐢']]],
 ['Which one can we eat?',[['banana','🍌'],['sandwich','🥪'],['apple','🍎']],[['shoe','👟'],['clock','⏰'],['chair','🪑'],['ball','⚽']]],
 ['Which one lives in the sea?',[['fish','🐟'],['whale','🐳'],['octopus','🐙']],[['lion','🦁'],['monkey','🐵'],['chicken','🐔'],['horse','🐴']]],
 ['What do we wear on our feet?',[['socks','🧦'],['shoes','👟']],[['hat','🎩'],['gloves','🧤'],['glasses','👓'],['crown','👑']]],
 ['What do we use when it rains?',[['umbrella','☂️']],[['spoon','🥄'],['ball','⚽'],['guitar','🎸'],['cake','🎂']]],
 ['Which one is cold?',[['ice cream','🍦'],['snowman','⛄']],[['sun','☀️'],['fire','🔥'],['soup','🍲']]],
 ['What do we see at night?',[['moon','🌙']],[['sun','☀️'],['rainbow','🌈'],['bee','🐝']]],
 ['What do we use to clean our teeth?',[['toothbrush','🪥']],[['key','🔑'],['pencil','✏️'],['spoon','🥄'],['sock','🧦']]],
 ['Which one has a very long neck?',[['giraffe','🦒']],[['pig','🐷'],['frog','🐸'],['rabbit','🐰'],['cat','🐱']]],
 ['Which one goes on train tracks?',[['train','🚂']],[['boat','⛵'],['airplane','✈️'],['bicycle','🚲'],['car','🚗']]],
 ['Who helps us when we are sick?',[['doctor','🧑‍⚕️']],[['farmer','🧑‍🌾'],['chef','🧑‍🍳'],['clown','🤡']]],
 ['What do we read?',[['book','📖']],[['apple','🍎'],['shoe','👟'],['drum','🥁'],['cup','🥤']]]];

/* original rhymes written for Toffee: [action picture, line] */
const RHYMES = [
 {t:"Toffee's tail",c:'#FF7A59',p:'🐶',n:[0,2,4,2,5,4,2,0],l:[['🐕',"Wag, wag, wag goes Toffee's tail,"],['🐌','Round and round like a curly snail.'],['🙌','Wag it high and wag it low,'],['💃','Wiggle your bottom and off we go!']]},
 {t:'Red balloons',c:'#2478E5',p:'🎈',n:[4,4,2,0,4,4,2,1],l:[['🖐️','Five red balloons by the garden door,'],['🎈','One floats away, and now there are four.'],['🌳','Four red balloons up over the tree,'],['💥','Pop goes one, and now there are three.'],['☁️','Three red balloons in the sky so blue,'],['⛵','One sails off, and now there are two.'],['☀️','Two red balloons playing in the sun,'],['💨','Whoosh goes the wind, and now there is one.'],['✊','One red balloon, hold it tight,'],['👋','Wave to the moon and say good night!']]},
 {t:'Puddle stomp',c:'#17A398',p:'🌧️',n:[0,0,2,4,3,2,1,0],l:[['🌧️','Drip, drop, drum on my yellow hat,'],['🐱','Splish goes the puppy, and splash goes the cat.'],['👢','Stamp your boots in the puddle, hooray!'],['🤸','Shake off the drops, and come out to play!']]},
 {t:'Brush brush',c:'#E8336D',p:'🪥',n:[2,4,2,4,5,4,2,1],l:[['🪥','Brush on the top, and brush below,'],['🔄','Round and round, nice and slow.'],['😁','Tickle the front, and tickle the back,'],['✨','Shiny teeth go clickety-clack!']]},
 {t:'Rainbow train',c:'#F59E0B',p:'🚂',n:[0,2,0,2,4,2,4,5],l:[['🚂','Chugga chugga, here comes the rainbow train,'],['🍎','Red for the apples, and blue for the rain.'],['🌻','Yellow for the flowers, green for the tree,'],['🎉','Toot toot! Hop on, and ride with me!']]},
 {t:'Sleepy stars',c:'#5B3FA8',p:'🌙',n:[4,2,0,2,1,0,1,0],l:[['🌅','The sun has tucked itself in bed,'],['🌙','The moon has a pillow under its head.'],['🥱','The stars are yawning, one, two, three,'],['😴','Sleep tight, puppy, and sleep tight, me.']]}];

const STICKERS = [['rocket','🚀'],['dinosaur','🦖'],['unicorn','🦄'],['ice cream','🍦'],['train','🚂'],['octopus','🐙'],['castle','🏰'],['fire truck','🚒'],
 ['butterfly','🦋'],['donut','🍩'],['turtle','🐢'],['guitar','🎸'],['rainbow','🌈'],['lion','🦁'],['helicopter','🚁'],['whale','🐳'],['watermelon','🍉'],
 ['sail boat','⛵'],['big wheel','🎡'],['parrot','🦜'],['robot','🤖'],['bee','🐝'],['trophy','🏆'],['racing car','🏎️']];

/* tunes for the xylophone: old melodies everyone knows, notes only */
const TUNES = [['Star song',[0,0,4,4,5,5,4,3,3,2,2,1,1,0]],['Lamb song',[2,1,0,1,2,2,2,1,1,1,2,4,4]],['Happy song',[2,2,3,4,4,3,2,1,0,0,1,2,2,1,1]]];

/* what the phone may hear when a child says a letter or number */
const HEAR = {a:['ay','eh','hey'],b:['bee','be'],c:['see','sea'],d:['dee','the'],e:['ee','he'],f:['ef','eff'],g:['gee','jee'],h:['aitch','age','each'],
 i:['eye','aye'],j:['jay'],k:['kay','okay'],l:['el','ell','elle'],m:['em'],n:['en','and','end'],o:['oh','owe'],p:['pee','pea'],q:['queue','cue'],
 r:['are','ar'],s:['ess','es','yes'],t:['tea','tee'],u:['you'],v:['vee','we'],w:['double you'],x:['ex','eggs'],y:['why'],z:['zee','zed','said'],
 one:['won','1'],two:['to','too','2'],three:['tree','free','3'],four:['for','fore','4'],five:['5'],six:['sicks','6'],seven:['7'],eight:['ate','8'],nine:['9'],ten:['10','tin'],
 airplane:['plane','aeroplane','aircraft'],bicycle:['bike','cycle'],rabbit:['bunny'],boat:['ship','sail boat'],flower:['sunflower'],rooster:['chicken','cock'],
 circle:['round'],diamond:['kite'],oval:['egg'],car:['cars'],cat:['kitty'],bear:['teddy'],turtle:['tortoise'],whale:['wail'],'ice cream':['icecream'],
 shoes:['shoe'],socks:['sock'],bee:['b','be'],sheep:['lamb'],cow:['cows'],orange:['oranges'],fish:['fishes'],juice:['jews'],sun:['son'],train:['choo choo'],couch:['sofa','coach'],present:['gift'],basket:['picnic'],'yo-yo':['yoyo','yo yo']};

/* build a puppy. fur: [id, spoken name, main colour, shade, first ear, second ear] */
const PARTS={
 look:[['toon','Cartoon me'],['soft','Cuddly me']],
 fur:[['toffee','Toffee brown','#C98247','#A9612F','#6E3B1E','#5C2F17'],['honey','Honey gold','#F2B544','#D9922B','#B8691C','#9E5614'],['cocoa','Chocolate','#8A5638','#6E3F26','#4A2817','#3D2012'],['cream','Vanilla cream','#F6DDB4','#E3C08C','#C9955C','#B58049'],
  ['smoke','Cloudy grey','#A9A6B0','#8B8794','#5F5A6B','#514C5C'],['mint','Minty green','#7FD1A6','#5BB588','#2F8560','#27724F'],['berry','Strawberry pink','#FF9DBB','#EB7A9E','#C2416D','#A8335B'],['grape','Grape purple','#B08BE0','#926BC8','#643E9E','#55328A']],
 ears:[['floppy','Floppy ears'],['round','Teddy ears'],['fold','Folded ears'],['curly','Curly ears']],
 tail:[['curl','A curly tail'],['fluffy','A fluffy tail'],['bobble','A little bobble tail'],['long','A long waggy tail']],
 marks:[['plain','No spots'],['spots','Lots of spots'],['patch','A pirate eye patch'],['star','A star tummy']],
 wear:[['scarf','A spotty scarf'],['bow','A big bow'],['collar','A shiny collar'],['cape','A super cape']],
 names:['Toffee','Mango','Pickle','Coco','Sunny','Noodle','Pepper','Button'],
 ask:{look:'Which me do you like best?',fur:'What colour shall I be?',ears:'Pick my ears!',tail:'Pick my tail, wag wag!',marks:'Do you want me to have spots?',wear:'What shall I wear?'}};

/* pretend games */
const MOVES=['Dance like a robot!','Dance like a wiggly worm!','Stomp like an elephant!','Flap like a chicken!','Dance like jelly!','Spin like a leaf!','March like a soldier!','Hop like a frog!'];
/* hide and seek: [name, picture, clue] */
const SPOTS=[['tree','🌳','something tall, with leaves'],['box','📦','something you can put toys in'],['house','🏠','something with a door'],['car','🚗','something with wheels'],['umbrella','☂️','something for rainy days'],
 ['couch','🛋️','something soft to sit on'],['basket','🧺','something for a picnic'],['present','🎁','something for a birthday'],['tent','⛺','something for camping'],['boat','⛵','something that floats']];
/* cafe: [one, many, picture] and the customers */
const FOOD=[['apple','apples','🍎'],['banana','bananas','🍌'],['strawberry','strawberries','🍓'],['cookie','cookies','🍪'],['carrot','carrots','🥕'],['egg','eggs','🥚'],['donut','donuts','🍩'],['sandwich','sandwiches','🥪']];
const GUESTS=[['Mister Bear','🐻'],['Lady Lion','🦁'],['Captain Frog','🐸'],['Miss Bunny','🐰'],['Doctor Owl','🦉'],['Little Pig','🐷'],['Chef Panda','🐼'],['Granny Koala','🐨']];
