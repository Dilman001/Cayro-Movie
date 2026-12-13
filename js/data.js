const MOVIES=[
{id:1,t:"Inception",y:2010,r:8.8,g:"scifi",c:"US",d:148,w:0,k:["#4c1d95","#0ea5e9"],s:"A thief who steals secrets through dreams is offered one last job: plant an idea instead."},
{id:2,t:"Parasite",y:2019,r:8.5,g:"thriller",c:"KR",d:132,w:0,k:["#14532d","#0f172a"],s:"A poor family schemes its way into the lives of a wealthy household, with consequences nobody planned."},
{id:3,t:"Spirited Away",y:2001,r:8.6,g:"anime",c:"JP",d:125,w:0,k:["#b91c1c","#f59e0b"],s:"A girl wanders into a spirit world and must work at a bathhouse to free her parents."},
{id:4,t:"The Dark Knight",y:2008,r:9.0,g:"action",c:"US",d:152,w:0,k:["#111827","#475569"],s:"Batman faces the Joker, an agent of chaos who pushes Gotham to its limit."},
{id:5,t:"Amélie",y:2001,r:8.3,g:"romance",c:"FR",d:122,w:0,k:["#065f46","#dc2626"],s:"A shy Parisian waitress quietly improves the lives of those around her."},
{id:6,t:"Home Alone",y:1990,r:7.7,g:"comedy",c:"US",d:103,w:1,k:["#7f1d1d","#1e3a8a"],s:"Left behind at Christmas, eight-year-old Kevin defends his house from two burglars."},
{id:7,t:"Love Actually",y:2003,r:7.6,g:"romance",c:"UK",d:135,w:1,k:["#be123c","#1e293b"],s:"Interwoven love stories unfold across London in the weeks before Christmas."},
{id:8,t:"The Polar Express",y:2004,r:6.6,g:"animation",c:"US",d:100,w:1,k:["#0c4a6e","#b45309"],s:"A boy boards a magical train bound for the North Pole on Christmas Eve."},
{id:9,t:"Das Boot",y:1981,r:8.4,g:"war",c:"DE",d:149,w:0,k:["#1f2937","#0e7490"],s:"The claustrophobic patrol of a German U-boat crew during the Battle of the Atlantic."},
{id:10,t:"Turtles Can Fly",y:2004,r:7.7,g:"drama",c:"IQ",d:98,w:0,k:["#a16207","#78350f"],s:"Children in a Kurdish refugee camp on the Iraq border prepare for war's arrival."},
{id:11,t:"Arrival",y:2016,r:7.9,g:"scifi",c:"US",d:116,w:0,k:["#334155","#94a3b8"],s:"A linguist is recruited to communicate with alien visitors before tensions boil over."},
{id:12,t:"Elf",y:2003,r:7.0,g:"comedy",c:"US",d:97,w:1,k:["#15803d","#b91c1c"],s:"A human raised by elves travels to New York to find his father."}];
const GENRES=["action","animation","comedy","drama","romance","scifi","thriller","war"];
const DETAILS={1:{dir:"Christopher Nolan",cast:["Leonardo DiCaprio","Joseph Gordon-Levitt","Elliot Page","Tom Hardy"]},2:{dir:"Bong Joon-ho",cast:["Song Kang-ho","Choi Woo-shik","Park So-dam"]},3:{dir:"Hayao Miyazaki",cast:["Rumi Hiiragi","Miyu Irino","Mari Natsuki"]},4:{dir:"Christopher Nolan",cast:["Christian Bale","Heath Ledger","Aaron Eckhart"]},5:{dir:"Jean-Pierre Jeunet",cast:["Audrey Tautou","Mathieu Kassovitz"]},6:{dir:"Chris Columbus",cast:["Macaulay Culkin","Joe Pesci","Daniel Stern"]},7:{dir:"Richard Curtis",cast:["Hugh Grant","Emma Thompson","Colin Firth"]},8:{dir:"Robert Zemeckis",cast:["Tom Hanks","Daryl Sabara"]},9:{dir:"Wolfgang Petersen",cast:["Jürgen Prochnow","Herbert Grönemeyer"]},10:{dir:"Bahman Ghobadi",cast:["Soran Ebrahim","Avaz Latif"]},11:{dir:"Denis Villeneuve",cast:["Amy Adams","Jeremy Renner","Forest Whitaker"]},12:{dir:"Jon Favreau",cast:["Will Ferrell","James Caan","Zooey Deschanel"]}};
const SERIES=[
{id:1,t:"Breaking Bad",y:2008,r:9.5,g:"crime",c:"US",d:47,n:[7,13,13,13,16],cr:"Vince Gilligan",cast:["Bryan Cranston","Aaron Paul"],k:["#14532d","#eab308"],s:"A chemistry teacher turns to making methamphetamine after a cancer diagnosis."},
{id:2,t:"Dark",y:2017,r:8.7,g:"scifi",c:"DE",d:55,n:[10,8,8],cr:"Baran bo Odar, Jantje Friese",cast:["Louis Hofmann","Lisa Vicari"],k:["#0f172a","#64748b"],s:"A child's disappearance in a small German town exposes secrets spanning generations."},
{id:3,t:"Squid Game",y:2021,r:8.0,g:"thriller",c:"KR",d:55,n:[9,7,6],cr:"Hwang Dong-hyuk",cast:["Lee Jung-jae","Park Hae-soo"],k:["#be185d","#0d9488"],s:"Debt-ridden contestants risk their lives in deadly children's games for a huge prize."},
{id:4,t:"Chernobyl",y:2019,r:9.3,g:"drama",c:"UK",d:65,n:[5],cr:"Craig Mazin",cast:["Jared Harris","Emily Watson"],k:["#365314","#a16207"],s:"The 1986 nuclear disaster and the people who fought to contain it."},
{id:5,t:"Stranger Things",y:2016,r:8.6,g:"scifi",c:"US",d:50,n:[8,9,8,9,8],cr:"The Duffer Brothers",cast:["Millie Bobby Brown","Finn Wolfhard"],k:["#7f1d1d","#1e1b4b"],s:"Kids in a small Indiana town confront secret experiments and a parallel dimension."},
{id:6,t:"The Crown",y:2016,r:8.6,g:"drama",c:"UK",d:55,n:[10,10,10,10,10,10],cr:"Peter Morgan",cast:["Claire Foy","Olivia Colman","Imelda Staunton"],k:["#1e3a8a","#b45309"],s:"The reign of Queen Elizabeth II, from her wedding to the modern era."}];
const PEOPLE={};`Christopher Nolan|UK|1970|d
Bong Joon-ho|KR|1969|d
Hayao Miyazaki|JP|1941|d
Jean-Pierre Jeunet|FR|1953|d
Chris Columbus|US|1958|d
Richard Curtis|UK|1956|d
Robert Zemeckis|US|1952|d
Wolfgang Petersen|DE|1941|d
Bahman Ghobadi|KU|1969|d
Denis Villeneuve|CA|1967|d
Jon Favreau|US|1966|d
Leonardo DiCaprio|US|1974|a
Joseph Gordon-Levitt|US|1981|a
Elliot Page|CA|1987|a
Tom Hardy|UK|1977|a
Song Kang-ho|KR|1967|a
Choi Woo-shik|KR|1990|a
Park So-dam|KR|1991|a
Rumi Hiiragi|JP|1987|a
Miyu Irino|JP|1988|a
Mari Natsuki|JP|1952|a
Christian Bale|UK|1974|a
Heath Ledger|AU|1979|a
Aaron Eckhart|US|1968|a
Audrey Tautou|FR|1976|a
Mathieu Kassovitz|FR|1967|a
Macaulay Culkin|US|1980|a
Joe Pesci|US|1943|a
Daniel Stern|US|1957|a
Hugh Grant|UK|1960|a
Emma Thompson|UK|1959|a
Colin Firth|UK|1960|a
Tom Hanks|US|1956|a
Daryl Sabara|US|1992|a
Jürgen Prochnow|DE|1941|a
Herbert Grönemeyer|DE|1956|a
Soran Ebrahim|KU||a
Avaz Latif|KU||a
Amy Adams|US|1974|a
Jeremy Renner|US|1971|a
Forest Whitaker|US|1961|a
Will Ferrell|US|1967|a
James Caan|US|1940|a
Zooey Deschanel|US|1980|a
Bryan Cranston|US|1956|a
Aaron Paul|US|1979|a
Louis Hofmann|DE|1997|a
Lisa Vicari|DE|1997|a
Lee Jung-jae|KR|1972|a
Park Hae-soo|KR|1981|a
Jared Harris|UK|1961|a
Emily Watson|UK|1967|a
Millie Bobby Brown|UK|2004|a
Finn Wolfhard|CA|2002|a
Claire Foy|UK|1984|a
Olivia Colman|UK|1973|a
Imelda Staunton|UK|1956|a`.split('\n').forEach(l=>{const[a,b,c,d]=l.split('|');PEOPLE[a]=[b,c||null,d]});

/* ===== More movies, anime and series ===== */
GENRES.unshift("anime");GENRES.push("crime","fantasy","horror");
(()=>{
const m=(id,t,y,r,g,c,d,k,dir,cast,s,w)=>{MOVIES.push({id,t,y,r,g,c,d,w:w?1:0,k,s});DETAILS[id]={dir,cast}};
/* anime films */
m(13,"Your Name",2016,8.4,"anime","JP",106,["#be185d","#1e3a8a"],"Makoto Shinkai",["Ryunosuke Kamiki","Mone Kamishiraishi"],"Two teenagers who have never met start swapping bodies in their sleep, then set out to find each other.");
m(14,"Princess Mononoke",1997,8.3,"anime","JP",134,["#14532d","#92400e"],"Hayao Miyazaki",["Yoji Matsuda","Yuriko Ishida","Yuko Tanaka"],"A young prince cursed by a demon boar is drawn into a war between forest gods and an iron-making town.");
m(15,"My Neighbor Totoro",1988,8.1,"anime","JP",86,["#15803d","#0ea5e9"],"Hayao Miyazaki",["Noriko Hidaka","Chika Sakamoto"],"Two sisters who move to the countryside befriend gentle forest spirits near their new home.");
m(16,"Akira",1988,8.0,"anime","JP",124,["#991b1b","#0f172a"],"Katsuhiro Otomo",["Mitsuo Iwata","Nozomu Sasaki"],"In neon-lit Neo-Tokyo, a biker gang member gains terrifying psychic powers after a military experiment.");
m(17,"Grave of the Fireflies",1988,8.5,"anime","JP",89,["#78350f","#0c4a6e"],"Isao Takahata",["Tsutomu Tatsumi","Ayano Shiraishi"],"Two siblings struggle to survive in Japan during the final months of the Second World War.");
m(18,"Howl's Moving Castle",2004,8.2,"anime","JP",119,["#0e7490","#7c3aed"],"Hayao Miyazaki",["Chieko Baisho","Takuya Kimura"],"A young hatter cursed with old age takes refuge in a wizard's walking castle.");
m(19,"A Silent Voice",2016,8.1,"anime","JP",130,["#0ea5e9","#f472b6"],"Naoko Yamada",["Miyu Irino","Saori Hayami"],"A former bully seeks forgiveness from the deaf classmate whose life he once made miserable.");
m(20,"Perfect Blue",1997,8.0,"anime","JP",81,["#1e1b4b","#be123c"],"Satoshi Kon",["Junko Iwao","Rica Matsumoto"],"A pop idol turned actress is haunted by a stalker as reality and performance blur together.");
m(21,"Demon Slayer: Mugen Train",2020,8.2,"anime","JP",117,["#b91c1c","#0f172a"],"Haruo Sotozaki",["Natsuki Hanae","Akari Kito"],"Tanjiro and his companions board a train where passengers are falling into dreams and a demon waits.");
m(22,"Weathering with You",2019,7.5,"anime","JP",112,["#1d4ed8","#38bdf8"],"Makoto Shinkai",["Kotaro Daigo","Nana Mori"],"A runaway teen meets a girl who can briefly clear the sky in a Tokyo drowning in rain.");
m(23,"Ghost in the Shell",1995,7.9,"anime","JP",83,["#0f766e","#0f172a"],"Mamoru Oshii",["Atsuko Tanaka","Akio Otsuka"],"A cyborg security agent hunts a hacker known as the Puppet Master in a networked future.");
m(24,"Wolf Children",2012,8.2,"anime","JP",117,["#65a30d","#0369a1"],"Mamoru Hosoda",["Aoi Miyazaki","Takao Osawa"],"A young mother raises two children who can turn into wolves, far from anyone who might judge them.");
/* more films */
m(25,"The Godfather",1972,9.2,"crime","US",175,["#1c1917","#92400e"],"Francis Ford Coppola",["Marlon Brando","Al Pacino","Robert Duvall"],"The aging head of a crime dynasty hands his empire to his reluctant youngest son.");
m(26,"Pulp Fiction",1994,8.9,"crime","US",154,["#b45309","#7f1d1d"],"Quentin Tarantino",["John Travolta","Uma Thurman","Samuel L. Jackson"],"Interlocking stories of hitmen, a boxer and a gangster's wife unfold across Los Angeles.");
m(27,"Interstellar",2014,8.7,"scifi","US",169,["#0f172a","#f59e0b"],"Christopher Nolan",["Matthew McConaughey","Anne Hathaway","Jessica Chastain"],"Astronauts travel through a wormhole in search of a new home for a dying Earth.");
m(28,"Fight Club",1999,8.8,"drama","US",139,["#374151","#ea580c"],"David Fincher",["Brad Pitt","Edward Norton","Helena Bonham Carter"],"An insomniac office worker and a soap salesman start an underground fight club that spirals out of control.");
m(29,"Whiplash",2014,8.5,"drama","US",106,["#111827","#d97706"],"Damien Chazelle",["Miles Teller","J. K. Simmons"],"A young jazz drummer pushes himself to the edge under a ruthless conservatory teacher.");
m(30,"La La Land",2016,8.0,"romance","US",128,["#7c3aed","#f97316"],"Damien Chazelle",["Ryan Gosling","Emma Stone"],"A pianist and an aspiring actress fall in love while chasing their dreams in Los Angeles.");
m(31,"Oldboy",2003,8.3,"thriller","KR",120,["#7f1d1d","#14532d"],"Park Chan-wook",["Choi Min-sik","Yoo Ji-tae"],"A man freed after fifteen years of unexplained captivity hunts for whoever was behind it.");
m(32,"Train to Busan",2016,7.6,"horror","KR",118,["#991b1b","#1e293b"],"Yeon Sang-ho",["Gong Yoo","Ma Dong-seok"],"Passengers on a high-speed train fight to survive a sudden outbreak.");
m(33,"Pan's Labyrinth",2006,8.2,"fantasy","ES",118,["#14532d","#581c87"],"Guillermo del Toro",["Ivana Baquero","Sergi López"],"In Franco's Spain, a girl discovers a dark fairy-tale world beneath the brutality around her.");
m(34,"The Lord of the Rings: The Fellowship of the Ring",2001,8.9,"fantasy","NZ",178,["#166534","#a16207"],"Peter Jackson",["Elijah Wood","Ian McKellen","Viggo Mortensen"],"A hobbit sets out with eight companions to destroy a ring of terrible power.");
m(35,"Back to the Future",1985,8.5,"scifi","US",116,["#1e3a8a","#f59e0b"],"Robert Zemeckis",["Michael J. Fox","Christopher Lloyd"],"A teenager accidentally travels to 1955 and has to make sure his parents fall in love.");
m(36,"Mad Max: Fury Road",2015,8.1,"action","AU",120,["#b45309","#1c1917"],"George Miller",["Charlize Theron","Tom Hardy"],"In a desert wasteland, a rebel driver and a drifter flee a warlord across a relentless chase.");
m(37,"Saving Private Ryan",1998,8.6,"war","US",169,["#374151","#0c4a6e"],"Steven Spielberg",["Tom Hanks","Matt Damon"],"After D-Day, a squad is sent behind enemy lines to bring one paratrooper home.");
m(38,"Coco",2017,8.4,"animation","US",105,["#ea580c","#7c3aed"],"Lee Unkrich",["Anthony Gonzalez","Gael García Bernal"],"A boy who dreams of music enters the Land of the Dead to uncover his family's past.");
m(39,"A Separation",2011,8.3,"drama","IR",123,["#0f766e","#78350f"],"Asghar Farhadi",["Peyman Moaadi","Leila Hatami"],"A couple's separation leads to a legal dispute that exposes the secrets of two families.");
m(40,"Seven Samurai",1954,8.6,"action","JP",207,["#1c1917","#a16207"],"Akira Kurosawa",["Toshiro Mifune","Takashi Shimura"],"A poor village hires seven masterless warriors to defend it from bandits.");
m(41,"The Nightmare Before Christmas",1993,7.9,"animation","US",76,["#111827","#f97316"],"Henry Selick",["Danny Elfman","Chris Sarandon","Catherine O'Hara"],"The ruler of Halloween Town discovers Christmas and decides to take it over.",1);
m(42,"Klaus",2019,8.2,"animation","ES",96,["#0c4a6e","#b91c1c"],"Sergio Pablos",["Jason Schwartzman","J. K. Simmons"],"A spoiled postman sent to a frozen island teams up with a reclusive toymaker.",1);
m(43,"Die Hard",1988,8.2,"action","US",132,["#7f1d1d","#1e3a8a"],"John McTiernan",["Bruce Willis","Alan Rickman"],"On Christmas Eve, an off-duty cop fights terrorists who seize a Los Angeles tower.",1);
/* series */
const s=(id,t,y,r,g,c,d,n,cr,cast,k,sy)=>SERIES.push({id,t,y,r,g,c,d,n,cr,cast,k,s:sy});
s(7,"Attack on Titan",2013,9.1,"anime","JP",24,[25,12,22,28],"Hajime Isayama",["Yuki Kaji","Yui Ishikawa","Marina Inoue"],["#7f1d1d","#374151"],"Humanity hides behind giant walls from man-eating titans until a young soldier uncovers the truth behind them.");
s(8,"Death Note",2006,8.6,"anime","JP",23,[37],"Tsugumi Ohba, Takeshi Obata",["Mamoru Miyano","Kappei Yamaguchi","Aya Hirano"],["#0f172a","#b91c1c"],"A student finds a notebook that kills anyone whose name is written in it and is drawn into a duel with a genius detective.");
s(9,"Fullmetal Alchemist: Brotherhood",2009,9.1,"anime","JP",24,[64],"Hiromu Arakawa",["Romi Park","Rie Kugimiya","Shinichiro Miki"],["#b45309","#1e3a8a"],"Two brothers search for the Philosopher's Stone to restore the bodies they lost to forbidden alchemy.");
s(10,"Cowboy Bebop",1998,8.9,"anime","JP",24,[26],"Shinichiro Watanabe",["Koichi Yamadera","Unsho Ishizuka","Megumi Hayashibara"],["#1e3a8a","#f59e0b"],"A crew of bounty hunters drifts through the solar system, chasing criminals and their own pasts.");
s(11,"Demon Slayer",2019,8.7,"anime","JP",24,[26,18,11,8],"Koyoharu Gotouge",["Natsuki Hanae","Akari Kito","Hiro Shimono"],["#b91c1c","#14532d"],"After his family is killed by demons, a boy trains as a slayer to find a cure for his sister.");
s(12,"Jujutsu Kaisen",2020,8.6,"anime","JP",24,[24,23],"Gege Akutami",["Junya Enoki","Yuma Uchida","Asami Seto"],["#1e1b4b","#7c3aed"],"A high-schooler swallows a cursed object and joins a school of sorcerers who fight curses.");
s(13,"Steins;Gate",2011,8.8,"anime","JP",24,[24],"5pb., Nitroplus",["Mamoru Miyano","Asami Imai"],["#b45309","#0f766e"],"A self-styled mad scientist finds that text messages can be sent to the past, with dangerous results.");
s(14,"Neon Genesis Evangelion",1995,8.5,"anime","JP",24,[26],"Hideaki Anno",["Megumi Ogata","Megumi Hayashibara","Kotono Mitsuishi"],["#581c87","#16a34a"],"Teenagers pilot giant machines to defend a futuristic Tokyo from mysterious beings called Angels.");
s(15,"Vinland Saga",2019,8.8,"anime","JP",24,[24,24],"Makoto Yukimura",["Yuto Uemura","Yoshimasa Hosoya"],["#0c4a6e","#92400e"],"A young Viking warrior seeks revenge while a world of raiders and kings tears itself apart.");
s(16,"One Punch Man",2015,8.7,"anime","JP",24,[12,12],"ONE",["Makoto Furukawa","Kaito Ishikawa"],["#f59e0b","#b91c1c"],"A hero who can defeat anyone with a single punch searches for an opponent who can finally challenge him.");
s(17,"Game of Thrones",2011,9.2,"fantasy","US",57,[10,10,10,10,10,10,7,6],"David Benioff, D. B. Weiss",["Emilia Clarke","Kit Harington","Peter Dinklage"],["#0f172a","#64748b"],"Noble families wage war for the Iron Throne while an ancient threat gathers in the north.");
s(18,"Sherlock",2010,9.1,"crime","UK",88,[3,3,3,3],"Mark Gatiss, Steven Moffat",["Benedict Cumberbatch","Martin Freeman"],["#1e3a8a","#78350f"],"A brilliant consulting detective and an army doctor solve crimes in modern London.");
s(19,"Peaky Blinders",2013,8.8,"crime","UK",58,[6,6,6,6,6,6],"Steven Knight",["Cillian Murphy","Tom Hardy","Helen McCrory"],["#1c1917","#a16207"],"A Birmingham gang led by Tommy Shelby rises through the underworld after the First World War.");
s(20,"Better Call Saul",2015,8.9,"crime","US",46,[10,10,10,10,13,13],"Vince Gilligan, Peter Gould",["Bob Odenkirk","Rhea Seehorn","Jonathan Banks"],["#b45309","#1e3a8a"],"A small-time lawyer slowly turns into the fast-talking Saul Goodman.");
s(21,"Friends",1994,8.9,"comedy","US",22,[24,24,25,24,24,25,24,24,24,18],"David Crane, Marta Kauffman",["Jennifer Aniston","Courteney Cox","Matt LeBlanc"],["#7c3aed","#f59e0b"],"Six friends navigate work, love and life in New York City.");
/* people (only where nationality differs from the title's country, or the birth year is well known) */
`Makoto Shinkai|JP|1973|d
Isao Takahata|JP|1935|d
Katsuhiro Otomo|JP|1954|d
Naoko Yamada|JP|1984|d
Satoshi Kon|JP|1963|d
Mamoru Oshii|JP|1951|d
Mamoru Hosoda|JP|1967|d
Haruo Sotozaki|JP||d
Akira Kurosawa|JP|1910|d
Francis Ford Coppola|US|1939|d
Quentin Tarantino|US|1963|d
David Fincher|US|1962|d
Damien Chazelle|US|1985|d
Park Chan-wook|KR|1963|d
Yeon Sang-ho|KR|1978|d
Guillermo del Toro|MX|1964|d
Peter Jackson|NZ|1961|d
George Miller|AU|1945|d
Steven Spielberg|US|1946|d
Asghar Farhadi|IR|1972|d
Henry Selick|US|1952|d
Sergio Pablos|ES||d
John McTiernan|US|1951|d
Lee Unkrich|US|1967|d
Natsuki Hanae|JP|1991|a
Takuya Kimura|JP|1972|a
Chieko Baisho|JP|1941|a
Aoi Miyazaki|JP|1985|a
Megumi Hayashibara|JP|1967|a
Toshiro Mifune|JP|1920|a
Brad Pitt|US|1963|a
Edward Norton|US|1969|a
Helena Bonham Carter|UK|1966|a
Marlon Brando|US|1924|a
Al Pacino|US|1940|a
Ryan Gosling|CA|1980|a
Michael J. Fox|CA|1961|a
Gael García Bernal|MX|1978|a
Ivana Baquero|ES|1994|a
Sergi López|ES|1965|a
Elijah Wood|US|1981|a
Ian McKellen|UK|1939|a
Viggo Mortensen|US|1958|a
Charlize Theron|ZA|1975|a
Jason Schwartzman|US|1980|a
J. K. Simmons|US|1955|a
Alan Rickman|UK|1946|a
Cillian Murphy|IE|1976|a
Emilia Clarke|UK|1986|a
Kit Harington|UK|1986|a`.split('\n').forEach(l=>{const[a,b,c,d]=l.split('|');PEOPLE[a]=[b,c||null,d]});
})();
