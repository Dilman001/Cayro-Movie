/* ===== Pack 4: recent releases (2023-2025) and extra titles for thin genres. Ratings and runtimes are approximate. ===== */
(()=>{
const m=(id,t,y,r,g,c,d,k,dir,cast,s)=>{MOVIES.push({id,t,y,r,g,c,d,w:0,k,s});DETAILS[id]={dir,cast}};
m(79,"Dune: Part Two",2024,8.5,"scifi","US",166,["#92400e","#1e293b"],"Denis Villeneuve",["Timothée Chalamet","Zendaya","Rebecca Ferguson"],"Paul Atreides joins the Fremen on Arrakis and sets out to avenge his family while the war for the desert planet widens.");
m(80,"Oppenheimer",2023,8.3,"drama","US",180,["#7c2d12","#0f172a"],"Christopher Nolan",["Cillian Murphy","Emily Blunt","Robert Downey Jr."],"The physicist who led the Manhattan Project faces the cost of the weapon he helped create.");
m(81,"Inside Out 2",2024,7.6,"cartoon","US",96,["#7c3aed","#f59e0b"],"Kelsey Mann",["Amy Poehler","Maya Hawke","Kensington Tallman"],"Riley turns thirteen and new emotions arrive at headquarters, including a very anxious one.");
m(82,"The Wild Robot",2024,8.2,"cartoon","US",102,["#166534","#0e7490"],"Chris Sanders",["Lupita Nyong'o","Pedro Pascal","Kit Connor"],"A robot stranded on a wild island learns to survive by raising an orphaned gosling.");
m(83,"Anora",2024,7.4,"drama","US",139,["#be123c","#1e1b4b"],"Sean Baker",["Mikey Madison","Mark Eydelshteyn","Yura Borisov"],"A young Brooklyn dancer impulsively marries the son of a Russian oligarch, and his family comes to undo it.");
m(84,"Sinners",2025,7.5,"horror","US",137,["#7f1d1d","#0c0a09"],"Ryan Coogler",["Michael B. Jordan","Hailee Steinfeld","Miles Caton"],"Twin brothers open a juke joint in 1930s Mississippi and a dark presence follows the crowd inside.");
m(85,"KPop Demon Hunters",2025,7.6,"cartoon","US",95,["#db2777","#4c1d95"],"Maggie Kang",["Arden Cho","May Hong","Ji-young Yoo"],"A pop trio secretly protects the world from demons with the power of their music.");
m(86,"The Grand Budapest Hotel",2014,8.1,"comedy","US",99,["#be185d","#fbbf24"],"Wes Anderson",["Ralph Fiennes","F. Murray Abraham","Tony Revolori"],"A legendary concierge and his young lobby boy are pulled into a theft and a family feud between the wars.");
m(87,"Groundhog Day",1993,8.0,"comedy","US",101,["#475569","#f59e0b"],"Harold Ramis",["Bill Murray","Andie MacDowell","Chris Elliott"],"A cynical weatherman relives the same day in a small town until he learns to change.");
m(88,"Before Sunrise",1995,8.1,"romance","US",101,["#7c2d12","#fb923c"],"Richard Linklater",["Ethan Hawke","Julie Delpy","Andrea Eckert"],"Two strangers on a train get off in Vienna and spend one night talking.");
m(89,"Pride & Prejudice",2005,7.8,"romance","UK",129,["#3f6212","#a16207"],"Joe Wright",["Keira Knightley","Matthew Macfadyen","Judi Dench"],"Elizabeth Bennet navigates family pressure and first impressions in rural England.");
m(90,"Get Out",2017,7.7,"horror","US",104,["#1e293b","#7f1d1d"],"Jordan Peele",["Daniel Kaluuya","Allison Williams","Bradley Whitford"],"A young photographer visits his girlfriend's family estate and finds the weekend is not what it seems.");
m(91,"Gone Girl",2014,8.1,"mystery","US",149,["#0f172a","#b91c1c"],"David Fincher",["Ben Affleck","Rosamund Pike","Neil Patrick Harris"],"A man becomes the main suspect when his wife disappears on their fifth anniversary.");
m(92,"Paddington 2",2017,7.8,"family","UK",103,["#1d4ed8","#b91c1c"],"Paul King",["Ben Whishaw","Hugh Bonneville","Sally Hawkins"],"Paddington is framed for a theft and the Browns set out to clear his name.");
const s=(id,t,y,r,g,c,d,n,cr,cast,k,sy)=>SERIES.push({id,t,y,r,g,c,d,n,cr,cast,k,s:sy});
s(37,"Shōgun",2024,8.6,"drama","US",58,[10],"Rachel Kondo, Justin Marks",["Hiroyuki Sanada","Cosmo Jarvis","Anna Sawai"],["#7f1d1d","#0f172a"],"An English pilot washes ashore in feudal Japan and is drawn into a struggle for power between rival lords.");
s(38,"Adolescence",2025,8.0,"drama","UK",55,[4],"Jack Thorne, Stephen Graham",["Stephen Graham","Owen Cooper","Ashley Walters"],["#1e293b","#0e7490"],"A family is shaken when their thirteen-year-old son is arrested for a classmate's death.");
s(39,"Severance",2022,8.7,"thriller","US",50,[9,10],"Dan Erickson",["Adam Scott","Britt Lower","Patricia Arquette"],["#0e7490","#e2e8f0"],"Office workers undergo a procedure that splits their work memories from their personal lives.");
`Timothée Chalamet|US|1995|a
Zendaya|US|1996|a
Denis Villeneuve|CA|1967|d
Emily Blunt|UK|1983|a
Robert Downey Jr.|US|1965|a
Kelsey Mann|US||d
Amy Poehler|US|1971|a
Maya Hawke|US|1998|a
Chris Sanders|US|1962|d
Sean Baker|US|1971|d
Mikey Madison|US|1999|a
Ryan Coogler|US|1986|d
Michael B. Jordan|US|1987|a
Hailee Steinfeld|US|1996|a
Wes Anderson|US|1969|d
Ralph Fiennes|UK|1962|a
Harold Ramis|US|1944|d
Bill Murray|US|1950|a
Richard Linklater|US|1960|d
Ethan Hawke|US|1970|a
Julie Delpy|FR|1969|a
Joe Wright|UK|1972|d
Keira Knightley|UK|1985|a
Judi Dench|UK|1934|a
Jordan Peele|US|1979|d
Daniel Kaluuya|UK|1989|a
David Fincher|US|1962|d
Ben Affleck|US|1972|a
Rosamund Pike|UK|1979|a
Paul King|UK|1978|d
Ben Whishaw|UK|1980|a
Hugh Bonneville|UK|1963|a
Sally Hawkins|UK|1976|a
Hiroyuki Sanada|JP|1960|a
Stephen Graham|UK|1973|a
Adam Scott|US|1973|a
Patricia Arquette|US|1968|a
Cosmo Jarvis|UK|1989|a
Anna Sawai|JP|1992|a`.split('\n').forEach(l=>{const[a,b,c,d]=l.split('|');if(!PEOPLE[a])PEOPLE[a]=[b,c||null,d]});
const T={en:{ux_sample:"Sample",ux_decade:"Decade",ux_older:"Before 1990"},ar:{ux_sample:"نموذج",ux_decade:"العقد",ux_older:"قبل 1990"},ku:{ux_sample:"نموونە",ux_decade:"دەیە",ux_older:"پێش 1990"}};
for(const k in T)Object.assign(I18N[k],T[k]);
})();
