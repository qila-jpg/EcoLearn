// All the notes live here. Edit or add topics freely: each topic becomes a page automatically.
const TOPICS = [
{ id:'why', icon:'🌍', title:'Why Recycling Matters', summary:'The big picture: waste, resources and our future.',
  sections:[
   { h:'The problem with waste', p:['Every product we make uses raw materials, energy and water. When we throw things away, all of that is lost, and the waste usually ends up in landfills, in the sea, or burned.','Recycling turns used materials into new products, so we need to dig, cut and drill less.'] },
   { h:'Main benefits', list:['Saves natural resources such as trees, oil and metal ores','Uses less energy than making products from raw materials','Reduces the waste sent to landfills','Cuts pollution and greenhouse gas emissions','Creates jobs in collecting, sorting and manufacturing'] },
   { h:'The 3Rs', p:['Recycling is only one part. The order of importance is: Reduce (use less), Reuse (use again), then Recycle.'], tip:'Best waste is the waste we never create. Refuse single-use items when you can.' }
 ]},
{ id:'how', icon:'♻️', title:'How to Manage Recyclables', summary:'Simple steps to sort, clean and place items correctly.',
  sections:[
   { h:'Step by step', list:['Separate: keep paper, plastic, aluminium and glass in different bins','Empty: pour out any liquid or leftover food','Rinse: a quick rinse is enough, no need to scrub','Dry: wet items can spoil paper and other recyclables','Flatten: squash boxes and bottles to save space','Place: put them in the correct bin or collection point'] },
   { h:'Common mistakes', list:['Putting food-stained paper or greasy pizza boxes in the paper bin','Bagging recyclables inside a plastic bag (many centres cannot open the bag)','Mixing different materials in one bin','Throwing away batteries or electronics in normal bins'], tip:'When in doubt, check your local council or waste authority. Rules differ between places.' },
   { h:'Where to keep your recycling at home', p:['Use two or three clearly labelled containers in the kitchen or near the door. Empty them regularly so they do not smell or attract pests.'] }
 ]},
{ id:'paper', icon:'📄', title:'Paper & Cardboard', summary:'What can and cannot be recycled, and why it matters.',
  sections:[
   { h:'What to recycle', list:['Newspapers, magazines, office paper','Cardboard boxes (flattened)','Paper bags, envelopes, notebooks (remove plastic covers)'] },
   { h:'What to avoid', list:['Greasy or food-soiled paper and tissue','Wet paper','Wax-coated or plastic-coated paper (such as some cups)'] },
   { h:'Why it matters', p:['Paper comes from trees, which absorb carbon dioxide and shelter wildlife. Recycling paper reduces the number of trees cut down and saves water and energy during production.','Paper fibres get shorter each time they are recycled, so they can only be recycled a limited number of times. That is why reducing paper use also matters.'] }
 ]},
{ id:'plastic', icon:'🧴', title:'Plastic', summary:'Types of plastic, how to prepare them and why they harm nature.',
  sections:[
   { h:'Know your plastic', p:['Many plastic items have a number inside a triangle (1 to 7). It shows the type of plastic. Bottles marked 1 (PET) and 2 (HDPE) are the most widely accepted. Other types are often harder to recycle, and acceptance depends on your area.'] },
   { h:'How to prepare', list:['Empty and rinse bottles and containers','Remove caps if your local rules ask for it','Flatten bottles to save space','Keep soft films such as chip bags and cling wrap out unless your area collects them'] },
   { h:'Impact on nature', p:['Plastic does not break down naturally. It slowly splits into tiny pieces called microplastics, which are found in rivers, oceans, soil and even in animals.','Animals can swallow plastic or get tangled in it, so keeping plastic out of nature protects wildlife.'], tip:'Reduce first: carry a reusable bottle, bag and container.' }
 ]},
{ id:'aluminium', icon:'🥫', title:'Aluminium & Metal', summary:'Why cans are one of the best things to recycle.',
  sections:[
   { h:'What to recycle', list:['Drink cans','Clean aluminium foil and trays','Metal food cans (rinsed)'] },
   { h:'Why it is special', p:['Aluminium can be recycled again and again without losing quality. Making new aluminium from recycled metal uses far less energy than making it from raw ore, with savings often quoted at around 95%.','Mining the ore (bauxite) can damage forests and land, so every recycled can helps reduce that pressure.'], tip:'Crushing cans saves space, but check whether your local collection prefers them whole.' }
 ]},
{ id:'impact', icon:'🌱', title:'Impact on Nature & Environment', summary:'How waste affects land, water, air, wildlife and climate.',
  sections:[
   { h:'Land', p:['Landfills take up space and can leak harmful liquids into soil and groundwater if not managed well.'] },
   { h:'Water', p:['Waste that is thrown carelessly can wash into drains, rivers and the sea. This pollutes water, harms fish and other marine life and can block drains, which increases flooding.'] },
   { h:'Air and climate', p:['Rotting food waste in landfills produces methane, a strong greenhouse gas. Burning waste openly releases smoke and toxic chemicals. Recycling and composting reduce these emissions.'] },
   { h:'Wildlife', p:['Animals can mistake waste for food or get trapped in it. Cleaner environments mean healthier habitats.'] },
   { h:'What you can do', list:['Sort your waste properly','Compost food scraps if possible','Join a community clean-up','Choose products with less packaging'] }
 ]},
{ id:'ewaste', icon:'🔋', title:'E-waste, Glass & Food Waste', summary:'Special items that need special handling.',
  sections:[
   { h:'E-waste (phones, batteries, cables)', p:['Electronics contain useful metals but also harmful substances such as lead and mercury. Never put them in a normal bin. Take them to an e-waste collection point or a shop that accepts them.'] },
   { h:'Glass', p:['Glass bottles and jars can be recycled many times. Rinse them and keep them whole. Window glass, mirrors and ceramics usually cannot go in the same bin.'] },
   { h:'Food waste', p:['Food scraps can become compost for plants. Plan meals, store food well and eat leftovers to reduce what you throw away.'] }
 ]},
{ id:'myths', icon:'🤔', title:'Myths & Quick Tips', summary:'Clear up common confusion.',
  sections:[
   { h:'Common myths', list:['"Everything with a recycling symbol can be recycled" – not always; it depends on local facilities.','"Dirty items are fine" – heavy food contamination can spoil a whole batch.','"Recycling alone will solve waste" – reducing and reusing come first.'] },
   { h:'Quick tips', list:['Rinse, dry, flatten','Do not bag your recyclables','Learn the rules for your area','Teach family and friends'] }
 ]}
];

// Quiz questions per topic. q = question, o = options, a = index of the correct option, e = explanation.
const QUIZZES = {
why: [
 { q:'Which order is best for handling waste?', o:['Recycle, reuse, reduce','Reduce, reuse, recycle','Reuse, recycle, reduce'], a:1, e:'Creating less waste in the first place is best, then reusing, and recycling comes after.' },
 { q:'Which is a benefit of recycling?', o:['Uses more raw materials','Saves natural resources and energy','Creates more landfill waste'], a:1, e:'Recycling reduces the need for new raw materials and often saves energy.' },
 { q:'Where does most unrecycled waste end up?', o:['Landfills, the sea or burned','Back in the factory','Turned into soil'], a:0, e:'Without recycling, waste usually goes to landfills, pollutes nature or gets burned.' }
],
how: [
 { q:'What should you do before recycling a food container?', o:['Nothing','Empty and rinse it','Fill it with water'], a:1, e:'Emptying and rinsing keeps food residue from spoiling other recyclables.' },
 { q:'Should you put recyclables inside a plastic bag?', o:['Yes, always','No, keep them loose','Only paper'], a:1, e:'Many sorting centres cannot open bags, so loose items are better.' },
 { q:'What should you do if you are unsure about a rule?', o:['Guess','Check your local council or waste authority','Throw it in any bin'], a:1, e:'Rules differ between places, so local guidance is the most reliable.' }
],
paper: [
 { q:'Which paper is NOT good for recycling?', o:['Newspaper','Greasy pizza-box paper','Clean cardboard'], a:1, e:'Grease and food residue contaminate paper fibres.' },
 { q:'What should you do with cardboard boxes?', o:['Flatten them','Fill them with trash','Burn them'], a:0, e:'Flattening saves space in bins and during transport.' },
 { q:'Why does reducing paper use still matter?', o:['Fibres get shorter each time, so paper can only be recycled a limited number of times','Paper cannot be recycled at all','Trees do not matter'], a:0, e:'Recycling helps, but using less paper is still better.' }
],
plastic: [
 { q:'What does the number in the triangle on plastic show?', o:['The price','The type of plastic','How many times it was recycled'], a:1, e:'The number (1 to 7) identifies the plastic type.' },
 { q:'What are tiny pieces of broken-down plastic called?', o:['Microplastics','Nanosand','Biofibres'], a:0, e:'Microplastics are found in water, soil and even animals.' },
 { q:'What is the best first step to cut plastic waste?', o:['Buy more plastic bags','Use reusable bottles and bags','Throw plastic in rivers'], a:1, e:'Reducing single-use plastic is better than recycling it.' }
],
aluminium: [
 { q:'How many times can aluminium be recycled without losing quality?', o:['Once','Twice','Again and again'], a:2, e:'Aluminium can be recycled over and over.' },
 { q:'Recycling aluminium uses ___ energy than making it from raw ore.', o:['much less','much more','the same'], a:0, e:'The savings are often quoted at around 95%.' },
 { q:'Which of these can go in the aluminium and metal bin?', o:['Clean drink cans','Dirty tissues','Broken glass'], a:0, e:'Clean cans and foil are valuable recyclables.' }
],
impact: [
 { q:'Which gas is produced by rotting food waste in landfills?', o:['Methane','Oxygen','Helium'], a:0, e:'Methane is a strong greenhouse gas.' },
 { q:'How can litter increase flooding?', o:['It blocks drains','It cools the air','It makes rain'], a:0, e:'Waste in drains stops water flowing away.' },
 { q:'Which action helps the environment?', o:['Sorting waste properly','Burning rubbish openly','Dumping waste in rivers'], a:0, e:'Proper sorting keeps waste out of nature and makes recycling possible.' }
],
ewaste: [
 { q:'Where should old phones and batteries go?', o:['Normal bin','An e-waste collection point','Down the drain'], a:1, e:'They contain harmful substances and useful metals.' },
 { q:'Which of these usually cannot go in the glass recycling bin?', o:['Rinsed jars','Mirrors and ceramics','Glass bottles'], a:1, e:'They are made differently and can spoil the recycling batch.' },
 { q:'What can food scraps become?', o:['Compost for plants','Plastic','Metal'], a:0, e:'Composting turns scraps into useful soil food.' }
],
myths: [
 { q:'True or false: everything with a recycling symbol can always be recycled.', o:['True','False'], a:1, e:'It depends on what local facilities accept.' },
 { q:'What does heavy food contamination do?', o:['Nothing','Can spoil a whole batch of recyclables','Makes it more valuable'], a:1, e:'Dirty items can contaminate otherwise good recyclables.' },
 { q:'Which three words sum up a good quick tip?', o:['Rinse, dry, flatten','Burn, bury, forget','Mix, wet, bag'], a:0, e:'Clean, dry and flat items are easiest to recycle.' }
]
};
