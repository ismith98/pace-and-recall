// Each passage: t title, p paragraphs, m main idea [correct, wrong, wrong],
// q questions [question, correct, wrong, wrong], s scan [prompt, text inside target sentence], c cards [question, answer]
window.PASSAGES = [
{id:'bees',t:'How bees give directions',p:[
'A honeybee that finds a good patch of flowers does not keep the news to herself. Back in the hive, she performs what scientists call the waggle dance: a short run across the honeycomb while shaking her body from side to side, followed by a loop back to the start, again and again. Other workers crowd around, following her movements in the dark.',
'The Austrian biologist Karl von Frisch spent decades decoding this dance, work that earned him a share of the 1973 Nobel Prize. He found that the direction of the waggle run carries a map. The hive\'s combs hang vertically, so the dancer uses straight up to stand for the direction of the sun. If the flowers lie 40 degrees to the right of the sun, she waggles at 40 degrees to the right of vertical.',
'Distance is encoded too. The longer the waggle run lasts, the farther away the food. A run of about one second points to flowers roughly a kilometre away, though the exact scale differs between bee populations. The more excited the dancer is about her find, the more times she repeats the dance, recruiting more foragers to the richest sources.'],
m:['Honeybees use a dance to tell hive-mates where food is','Honeybees dance to find their way back to the hive','Bees can only find flowers when the sun is out'],
q:[['On the comb, what does "straight up" stand for?','The direction of the sun','The hive entrance','North'],
['How does the dance show distance?','How long the waggle run lasts','How fast the bee spins','How many bees follow'],
['What makes a dancer repeat her dance more times?','A richer food source','A longer flight home','Cloudy weather']],
s:['When von Frisch\'s work won a Nobel Prize','1973 Nobel Prize'],
c:[['In the waggle dance, what does the angle of the run from vertical show?','The direction of the food relative to the sun'],['Who decoded the bee waggle dance?','Karl von Frisch (Nobel Prize, 1973)']]},

{id:'concrete',t:'Why Roman concrete lasts',p:[
'Many Roman harbour walls have stood in seawater for two thousand years, while modern concrete in the same conditions can crumble within decades. The difference lies in the recipe. Roman builders mixed lime with volcanic ash, much of it from around the Bay of Naples, and in the sea they packed this mortar around chunks of volcanic rock.',
'When seawater seeps into this mix, it does not simply eat away at it. Instead it triggers slow chemical reactions that grow new minerals, including a rare crystal called aluminous tobermorite. These crystals fill cracks and pores, so the material can actually grow stronger with age.',
'A 2023 study led by researchers at MIT found another trick. Roman concrete is dotted with small white lumps of lime, once dismissed as signs of careless mixing. The team argued they came from mixing with hot quicklime, and that when water later enters a crack, the lumps dissolve and redeposit as calcium carbonate, sealing the crack. The same family of materials built the dome of the Pantheon in Rome, still the largest dome of unreinforced concrete in the world.'],
m:['Roman concrete lasts because its ingredients keep reacting and repairing it','Romans reinforced their concrete with iron bars','Modern concrete outlasts Roman concrete in seawater'],
q:[['What did Romans mix with lime?','Volcanic ash','Crushed seashells','River clay'],
['What does seawater do to Roman marine concrete?','Grows new minerals that strengthen it','Slowly dissolves it','Nothing at all'],
['What were the white lime lumps once thought to be?','Signs of careless mixing','Decoration','Later repairs']],
s:['Which building has the largest unreinforced concrete dome','Pantheon'],
c:[['Which crystal grows in Roman concrete exposed to seawater?','Aluminous tobermorite'],['How do lime lumps help Roman concrete heal?','Water entering a crack dissolves them, and they redeposit as calcium carbonate that seals it']]},

{id:'tardigrade',t:'The toughness of water bears',p:[
'Tardigrades are tiny animals, most less than a millimetre long, with eight stubby legs ending in claws. Under a microscope they look like plump little bears lumbering through moss, which is why they are often called water bears. They live almost everywhere, from mountain tops to the deep sea, but most commonly in damp moss and lichen.',
'Their fame comes from what they can survive. When their surroundings dry out, many tardigrades curl into a shrivelled ball called a tun. They lose almost all of their body water and their metabolism slows to nearly nothing. In this state they can endure extreme cold, high doses of radiation and long stretches without water, then revive when they are wetted again.',
'In 2007 researchers sent dried tardigrades into orbit on a satellite and exposed them to the vacuum of space. Back on Earth, many were rehydrated and recovered, and some even went on to lay eggs that hatched. Tardigrades are not invincible, though. Active, hydrated water bears are far more fragile, and their toughness depends on entering the tun state.'],
m:['Tardigrades survive extremes by drying out into a dormant state','Tardigrades are the largest animals living in moss','Tardigrades live only in the deep sea'],
q:[['What is a tun?','A dried, curled-up dormant state','A tardigrade egg','A kind of moss'],
['What happened in 2007?','Dried tardigrades were exposed to space','Tardigrades were found on the Moon','Tardigrades were first discovered'],
['When are tardigrades most fragile?','When active and hydrated','When frozen','When in the tun state']],
s:['How many legs a tardigrade has','eight stubby legs'],
c:[['What is the dried survival state of a tardigrade called?','A tun'],['What did the 2007 space experiment show about tardigrades?','Dried tardigrades survived the vacuum of space, and some later laid eggs that hatched']]},

{id:'ebbinghaus',t:'The forgetting curve',p:[
'In the 1880s the German psychologist Hermann Ebbinghaus ran one of the strangest experiments in the history of science, with himself as the only subject. He memorised long lists of nonsense syllables such as DAX and BOK, chosen so that no meaning or earlier memory could help him. Then he tested how much he could still recall after different delays.',
'The results gave us the forgetting curve. Memory drops steeply at first, with much of a list lost within the first day, and then declines more slowly. But Ebbinghaus also noticed something hopeful: each time he relearned a list, it was forgotten more slowly than before.',
'He found that spreading practice out over several days beat cramming the same amount of practice into one sitting. More than a century of later research has confirmed this spacing effect, and it is one of the most reliable findings in the study of learning. It is the principle behind flashcard apps that schedule each review just as you are about to forget.'],
m:['Spacing out review beats cramming because memory fades in a predictable way','Nonsense words are easier to remember than real ones','People forget everything they learn within a day'],
q:[['Why did Ebbinghaus use nonsense syllables?','So meaning could not help his memory','They were shorter to write','To test other people'],
['What shape does the forgetting curve have?','Steep at first, then slower','Slow at first, then steep','A straight line'],
['What happens each time a list is relearned?','It is forgotten more slowly','It is forgotten faster','Nothing changes']],
s:['Examples of the nonsense syllables he used','DAX and BOK'],
c:[['What is the spacing effect?','Spreading practice over time beats cramming the same amount into one session'],['Who first measured the forgetting curve?','Hermann Ebbinghaus, in the 1880s']]},

{id:'fresnel',t:'The lens that lit the coast',p:[
'Before the 1820s, lighthouses relied on mirrors and big oil lamps, and much of their light was wasted. A lens could focus that light into a strong beam, but a solid glass lens large enough would have been enormously thick, heavy and likely to crack.',
'The French physicist Augustin-Jean Fresnel found a way around this. He realised that only the curved surface of a lens bends light, so the bulk of the glass behind it does little work. His design cut the lens into a set of concentric rings, each a thin slice of the curve, arranged around a central lens. The result focused light like a huge lens with a fraction of the glass.',
'Rings of prisms above and below caught light that would otherwise have escaped upward or downward. The first Fresnel lens went into the Cordouan lighthouse in France in 1823, and the design soon spread around the world, letting beams be seen much farther out at sea. Flattened versions of the same idea now appear in car headlights, overhead projectors and stage lights.'],
m:['Fresnel\'s ring-shaped lens focused lighthouse light without a huge, heavy lens','Fresnel invented the first oil lamp for lighthouses','Lighthouses stopped using lenses after the 1820s'],
q:[['What was wrong with a big solid lens?','Too thick and heavy','Too dim','It only worked by day'],
['Which part of a lens bends light, Fresnel realised?','Its curved surface','Its centre','Its edge'],
['Where was the first Fresnel lens installed?','The Cordouan lighthouse','A ship\'s lantern','A Paris theatre']],
s:['Modern devices that use the same idea','car headlights'],
c:[['How does a Fresnel lens save glass?','It splits the lens into thin concentric rings, keeping only the curved surface that bends light'],['Where and when was the first Fresnel lens used?','The Cordouan lighthouse, France, 1823']]},

{id:'monarch',t:'The monarch relay',p:[
'Every autumn, millions of monarch butterflies in eastern North America fly south, some covering more than 4,000 kilometres, to spend the winter in a few patches of fir forest high in the mountains of central Mexico. They cluster on the trees in such numbers that branches sag under their weight.',
'What makes the journey remarkable is that no butterfly makes the round trip. Summer monarchs live only a few weeks, but the generation born in late summer is different. These butterflies delay breeding and can live around eight months, long enough to fly to Mexico, survive the winter and start the trip north in spring. Their great-grandchildren are the ones that reach Canada.',
'So how do they find a place they have never been? Monarchs use the sun as a compass, correcting for its movement across the sky with an internal clock. Surprisingly, part of that clock is in their antennae: in experiments, monarchs with painted-over antennae lost their sense of direction. They may also use Earth\'s magnetic field on cloudy days.'],
m:['Monarchs navigate a multi-generation migration with a sun compass and internal clock','Monarchs live for years and make the trip many times','Monarchs spend the winter in Canada'],
q:[['How long can the late-summer generation live?','About eight months','A few weeks','Two years'],
['Who completes the journey back to Canada?','Later generations','The same butterflies that flew south','No monarchs return'],
['What happened to monarchs with painted antennae?','They lost their sense of direction','They flew faster','They stopped feeding']],
s:['Where monarchs spend the winter','central Mexico'],
c:[['Why can the migrating monarch generation live so long?','It delays breeding, living about eight months instead of a few weeks'],['What do monarchs use to navigate?','A sun compass corrected by an internal clock, partly in their antennae']]},

{id:'gps',t:'Relativity in your pocket',p:[
'A GPS receiver works out where you are by timing signals. Each satellite broadcasts the exact time its message was sent. Radio waves travel at the speed of light, so the delay tells your phone how far away that satellite is. With signals from at least four satellites, it can solve for its position in three dimensions and correct its own less precise clock.',
'Because light covers about 30 centimetres in a billionth of a second, the satellites\' atomic clocks must be astonishingly accurate. And here Einstein matters. The satellites move fast, which by special relativity makes their clocks tick slower, by about 7 microseconds a day. They also orbit about 20,000 kilometres up, where gravity is weaker, which by general relativity makes them tick faster, by about 45 microseconds a day.',
'The net effect is that satellite clocks gain about 38 microseconds a day. That sounds tiny, but if engineers ignored it, position errors would build up by roughly ten kilometres every day. So the clocks are deliberately set to tick slightly slow before launch, an everyday example of relativity at work.'],
m:['GPS depends on precise timing that must be corrected for relativity','GPS satellites use cameras to track phones','Relativity makes GPS impossible to use'],
q:[['How does a receiver measure distance to a satellite?','From the delay of its time signal','From the signal\'s colour','By bouncing a laser off it'],
['Why do satellite clocks run fast overall?','Weaker gravity outweighs their speed','They are built differently','They are nearer the Sun'],
['What would happen without the correction?','Errors of about 10 km a day','Errors of a few centimetres a year','Satellites would fall']],
s:['How many satellites a receiver needs','at least four satellites'],
c:[['How much do GPS satellite clocks gain each day from relativity?','About 38 microseconds'],['Why does a GPS receiver need four satellites?','To solve its three position coordinates plus its own clock error']]},

{id:'sourdough',t:'What makes sourdough rise',p:[
'Sourdough bread rises without any yeast from a packet. Instead it relies on a starter: a mixture of flour and water that has been left to ferment until it is full of wild yeasts and bacteria. Bakers keep a starter alive for years by feeding it fresh flour and water, and some claim theirs are decades old.',
'Two kinds of microbes share the work. The yeasts produce carbon dioxide, the gas that forms bubbles and makes the dough rise. Lactic acid bacteria, which typically far outnumber the yeasts, produce lactic and acetic acids. These acids give the bread its tangy flavour, and they also help it keep better, slowing mould and staling.',
'The partnership is stable because the acid makes the starter hostile to many other microbes, while the yeasts that live in sourdough tolerate it. Long fermentation also changes the dough itself, breaking down some of the starches and proteins in the flour. For most of history, this kind of fermentation was simply how leavened bread was made.'],
m:['Sourdough rises and gets its flavour from wild yeasts and bacteria working together','Sourdough is made with packet yeast and vinegar','Sourdough starters must be replaced every week'],
q:[['What makes sourdough rise?','Carbon dioxide from wild yeasts','Acid from bacteria','Baking soda'],
['What do the bacteria contribute?','Acids that add tang and slow staling','Most of the rising gas','Extra sugar'],
['Why do other microbes struggle in a starter?','The acid makes it hostile to them','It is kept too cold','It is full of salt']],
s:['What bakers feed a starter','feeding it fresh flour and water'],
c:[['Which microbe in sourdough makes the dough rise?','Wild yeast, by producing carbon dioxide'],['What do sourdough\'s lactic acid bacteria produce?','Lactic and acetic acids, which add tang and slow mould and staling']]},

{id:'venus',t:'The upside-down planet',p:[
'Venus is close to Earth in size, but it would be a terrible place to visit. Its thick atmosphere is mostly carbon dioxide, and the pressure at the surface is around 90 times that on Earth, similar to being nearly a kilometre deep in the ocean. Clouds of sulphuric acid hide the ground completely.',
'That dense atmosphere traps heat in a runaway greenhouse effect. The surface sits at about 465 degrees Celsius, hot enough to melt lead, making Venus hotter than Mercury even though Mercury is much closer to the Sun. The temperature barely changes between day and night or from the equator to the poles.',
'Venus is odd in how it turns, too. It spins very slowly and backwards compared with most planets, so the Sun would rise in the west. One rotation takes about 243 Earth days, while one orbit around the Sun takes about 225. In other words, a Venusian day, measured by one spin, is longer than its year.'],
m:['Venus is a hellish world with a crushing, heat-trapping atmosphere and a strange spin','Venus is the closest planet to the Sun','Venus has a thin atmosphere like Mars'],
q:[['Why is Venus hotter than Mercury?','Its thick atmosphere traps heat','It is closer to the Sun','Volcanoes cover its surface'],
['Where would the Sun rise on Venus?','In the west','In the east','It never rises'],
['Which is longer on Venus?','One rotation (its day)','One orbit (its year)','They are equal']],
s:['The surface pressure on Venus','90 times'],
c:[['Why is Venus hotter than Mercury?','Its thick carbon dioxide atmosphere causes a runaway greenhouse effect'],['How do a Venus rotation and a Venus year compare?','One rotation (about 243 Earth days) is longer than one orbit (about 225)']]},

{id:'krakatoa',t:'The loudest sound',p:[
'On 27 August 1883, the volcanic island of Krakatoa, between Java and Sumatra, tore itself apart in a series of enormous eruptions. The final explosion is often called the loudest sound in recorded history. It was heard on the island of Rodrigues, nearly 4,800 kilometres away across the Indian Ocean, where it was mistaken for distant gunfire.',
'Most of the deaths came not from the blast but from the sea. Collapsing parts of the volcano and flows of hot ash sent tsunamis over 30 metres high crashing into nearby coasts, destroying towns and villages. Official figures put the death toll at more than 36,000 people.',
'The effects spread around the planet. Barometers in cities across the world recorded the pressure wave as it circled the globe several times. Ash and sulphur gases thrown high into the atmosphere produced vivid red sunsets for months, and global temperatures dipped slightly the following year. In 1927 a new volcanic island, Anak Krakatau, meaning child of Krakatoa, rose from the sea where the old one had stood.'],
m:['Krakatoa\'s 1883 eruption was devastating nearby and felt around the world','Krakatoa erupted quietly and caused little damage','Krakatoa warmed the planet for decades'],
q:[['What caused most of the deaths?','Tsunamis','The sound of the blast','Ash falling in Europe'],
['How was the blast understood on Rodrigues?','As distant gunfire','As thunder','It was not heard there'],
['What appeared in 1927?','A new island, Anak Krakatau','A second great eruption','A tsunami warning system']],
s:['How far away the explosion was heard','4,800 kilometres'],
c:[['What killed most people in the 1883 Krakatoa eruption?','Tsunamis over 30 metres high'],['What global effects followed Krakatoa?','A pressure wave that circled Earth, red sunsets and slight cooling the next year']]},

{id:'octopus',t:'Built differently',p:[
'An octopus is built very differently from us. It has three hearts: two pump blood through the gills and a third pumps it around the rest of the body. Its blood is blue, because it carries oxygen with a copper-based molecule called haemocyanin instead of the iron-based haemoglobin in our red blood.',
'Its nervous system is just as unusual. A common octopus has roughly 500 million neurons, about as many as a dog, but around two-thirds of them are in its arms rather than its brain. Each arm can taste and touch with its suckers and carry out some movements on its own, reaching and grasping while the central brain is busy with other things.',
'The skin is a display system. Thousands of tiny colour cells called chromatophores can be opened and closed by muscles in a fraction of a second, letting an octopus change colour and pattern to match rocks, coral or sand. Many species can also change the texture of their skin, raising bumps and spikes, to complete the disguise.'],
m:['Octopuses have unusual hearts, blood, nerves and skin','Octopuses have as many neurons as humans','Octopuses are a kind of fish'],
q:[['Why is octopus blood blue?','It uses copper-based haemocyanin','It is rich in iron','It carries no oxygen'],
['Where are most of an octopus\'s neurons?','In its arms','In its brain','In its hearts'],
['What are chromatophores?','Colour cells in the skin','Taste cells in the suckers','Gill muscles']],
s:['What the three hearts do','two pump blood through the gills'],
c:[['How many hearts does an octopus have, and what do they do?','Three: two pump blood through the gills, one pumps it around the body'],['What share of an octopus\'s neurons are in its arms?','About two-thirds']]},

{id:'mercator',t:'The map that stretched the world',p:[
'In 1569 the Flemish mapmaker Gerardus Mercator published a world map designed for sailors. Its key feature was that a line of constant compass bearing, the course a ship follows if it keeps the same heading, appears on the map as a straight line. A navigator could draw a line between two ports, measure its angle and steer by it.',
'To achieve this, Mercator had to stretch the map. On a globe the lines of longitude meet at the poles, but on his map they run parallel. To keep shapes and angles correct locally, he stretched the north-south spacing by the same amount, more and more towards the poles.',
'The price is a huge distortion of size. Greenland looks about as big as Africa, but Africa is roughly fourteen times larger. Europe and North America look bigger than they are compared with places near the equator. Many online maps still use the projection because it keeps local shapes and directions correct when you zoom in on a street, but for comparing the sizes of countries it is misleading.'],
m:['Mercator\'s map keeps compass courses straight but badly distorts size','Mercator\'s map shows every country at its true size','Mercator drew the first map of Greenland'],
q:[['Why was the map useful to sailors?','Constant compass bearings are straight lines','It showed ocean depths','It showed true sizes'],
['How do lines of longitude appear on it?','Parallel','Meeting at the poles','Curved'],
['How much larger is Africa than Greenland?','About fourteen times','About twice','The same size']],
s:['Why online maps still use it','zoom in on a street'],
c:[['What does the Mercator projection preserve?','Angles and local shapes, so constant compass courses are straight lines'],['What is the main distortion of the Mercator projection?','Areas swell towards the poles, so Greenland looks as big as Africa']]},

{id:'bamboo',t:'The grass that keeps time',p:[
'Bamboo is a grass, and some species are among the fastest-growing plants on Earth. Under good conditions certain kinds can add around 90 centimetres in a single day. A new shoot comes out of the ground already as wide as it will ever be, and simply stretches upward, reaching full height in a few months.',
'Its flowering is even stranger. Many bamboo species flower only once every few decades, and some only after more than a century. When they do, plants of the same species across large areas often bloom at roughly the same time, whatever their location or conditions, as if following a shared internal calendar. After flowering and setting seed, the plants usually die.',
'This mass flowering can have dramatic effects. In north-east India, one species flowers about every 48 years, producing a flood of seeds. Rat populations explode on the sudden feast, and when the seeds run out the rats move on to farmers\' crops, leading to famine. The Mizo people have a name for the event: mautam.'],
m:['Bamboo grows extremely fast and flowers rarely, all at once','Bamboo is a tree that flowers every spring','Bamboo grows slowly but never dies'],
q:[['How does a bamboo shoot grow?','It emerges at full width and stretches up','It widens every year','It grows from the top down'],
['What usually happens after bamboo flowers?','The plants die','They grow faster','They flower again next year'],
['What is mautam?','A rat plague and famine after mass flowering','A bamboo species','A harvest festival']],
s:['How often one species in north-east India flowers','every 48 years'],
c:[['What is unusual about bamboo flowering?','Many species flower only every few decades, all at once over large areas, and then die'],['How fast can the fastest bamboo grow?','Around 90 cm in a day']]},

{id:'coffee',t:'How coffee spread',p:[
'A popular legend says coffee was discovered by an Ethiopian goatherd named Kaldi, who noticed his goats dancing after eating red berries from a certain shrub. It is a charming story, but it first appears in writing many centuries after it supposedly happened, so historians treat it as folklore.',
'The earliest reliable evidence of coffee drinking comes from the fifteenth century, in Sufi monasteries in Yemen. Members used the drink to stay alert during long nights of prayer. From there coffee spread to Mecca and Cairo, and by the mid-1500s Istanbul had public coffeehouses where people met to talk, play games and hear the news.',
'Coffeehouses reached Europe in the seventeenth century, and London had hundreds of them within a few decades. Some became so linked to particular trades that they turned into businesses themselves. Lloyd\'s of London, one of the best-known insurance markets in the world, began in a coffeehouse run by Edward Lloyd, where ship owners and merchants gathered to share shipping news.'],
m:['Coffee spread from monasteries in Yemen to coffeehouses around the world','Coffee was first grown in Europe','The Kaldi legend is well-documented history'],
q:[['Why do historians doubt the Kaldi story?','It was written down centuries later','Goats avoid berries','Coffee does not grow in Ethiopia'],
['Who were the first well-documented coffee drinkers?','Sufis in Yemen','Monks in London','Merchants in Venice'],
['What began in Edward Lloyd\'s coffeehouse?','An insurance market','A newspaper','A bank']],
s:['When Istanbul had public coffeehouses','mid-1500s'],
c:[['Where is the earliest reliable evidence of coffee drinking?','Sufi monasteries in Yemen, 15th century'],['Which famous business began in a London coffeehouse?','Lloyd\'s of London, the insurance market']]}
];
