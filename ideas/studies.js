const studies=['01-gallery','02-big-mud-fan','03-anatomical','04-dark','05-notebook','06-editorial','07-material','08-surreal'];
const titles=['The plinth','Big Mud Fan!','Anatomy of a hold','After dark','Studio notebook','Between forms','Clay, up close','A show of hands'];
const cues=['Turn through three silhouettes','Shuffle a cut-paper poster','Inspect the numbered details','Move the light across the clay','Turn the taped pages','Flip through a photo essay','Slide between surface and form','Move the hands. Catch the pot.'];
const photos={pair:'Two hand-held vessels at the studio table',grip:'Close view of clay fingers pressing into a vessel',bridge:'Two hands joining stacked vessels',palms:'Clay hand coasters on boards',cradle:'Terracotta-colored pot supported by fingers',sketches:'Hand-drawn coaster studies in a pocket notebook',wheel:'Cylinder on the wheel',rim:'Round vessel on a blue wheel',group:'Group of sculptural vessels',stack:'Stacked vessel on a wheel',clay:'Four lumps of clay in an apron',coasters:'Hand studies in progress'};

studies.push(...["09-shelf","10-film","11-index","12-cameo","13-paper","14-commission"]);
titles.push(...["The shelf","Studio filmstrip","Verb index","The cameo","Mud on paper","A piece for you"]);
cues.push(...["Pick a form from the shelf","Step through a sequence of studio photographs","Choose a gesture to change the image","Rotate the framing ornament","Fold open a studio story","Pick a starting point for an inquiry"]);

const validChoice=s=>/^(?:[1-9]|1[0-4])[1-6][1-9]$/.test(s);
const parts=s=>[+s.slice(0,-2),+s.at(-2),+s.at(-1)];
const num=n=>String(n).padStart(2,'0');
