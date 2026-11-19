// Unit 1 — Period 1: 1491–1607
// Summaries written for study purposes, organized chronologically.
window.APUSH = window.APUSH || { units: {} };

window.APUSH.units[1] = {
  number: 1,
  title: "1491–1607",
  name: "Native Societies, European Exploration & the Columbian Exchange",
  examWeight: "4–6%",
  overview:
    "Long before Europeans arrived, the Americas were home to millions of people living in diverse societies shaped by their environments: maize farmers in the Southwest and Mexico, mobile hunters on the Great Plains and in the Great Basin, fishing villages in the Pacific Northwest, and farming-and-hunting towns in the Northeast and Mississippi Valley. Starting in the late 1400s, European states—driven by the search for wealth, the spread of Christianity, and competition for power—sailed across the Atlantic. Columbus's voyages in 1492 began the Columbian Exchange, a massive transfer of plants, animals, people, and diseases that reshaped both hemispheres. Spain built a huge empire on conquest, forced Native labor, silver mining, and later enslaved African labor, creating a rigid racial hierarchy (the casta system). Native peoples died in enormous numbers from epidemic disease, but they also resisted, adapted, and negotiated. By 1607, England, France, and the Netherlands were challenging Spain's dominance, setting the stage for colonization in North America.",
  bigIdeas: [
    "Native American societies were diverse and adapted to their environments; there was no single 'Indian' way of life before contact.",
    "European exploration was driven by 'God, gold, and glory': new wealth, the spread of Christianity, and competition among new nation-states.",
    "The Columbian Exchange transformed diets, economies, and populations in Europe, Africa, and the Americas—and devastated Native peoples through disease.",
    "Spain built its empire on forced Native labor (encomienda), silver mining, and the Atlantic slave trade, organized by a racial hierarchy (casta system).",
    "Europeans and Native Americans held very different ideas about land, religion, and gender, which led to both conflict and cultural blending.",
    "Native peoples were not passive victims: they resisted, formed alliances, traded, and adapted European goods and animals to their own purposes.",
  ],
  eras: [
    { id: "native", label: "Native America Before Contact", range: "1491" },
    { id: "explore", label: "European Exploration & First Contact", range: "1400s–1520s" },
    { id: "spain", label: "The Spanish Empire & Columbian Exchange", range: "1492–1600" },
    { id: "rivals", label: "Rival Empires & Early Colonies", range: "1497–1607" },
  ],
  events: [
    {
      year: "1491",
      title: "Maize Cultivation in the Southwest & Mexico",
      wiki: "Ancestral Puebloans",
      era: "native",
      themes: ["GEO", "WXT", "SOC"],
      key: true,
      summary:
        "The spread of maize (corn) farming northward from Mexico allowed Native peoples in the American Southwest, such as the Pueblo, to settle in permanent villages. They built irrigation systems and multistory homes of adobe and stone.",
      significance:
        "Maize supported larger populations, more complex social structures, and settled life. A favorite exam example of how environment and agriculture shaped Native societies' development.",
    },
    {
      year: "1491",
      title: "Mobile Societies of the Great Basin & Great Plains",
      wiki: "Plains Indians",
      era: "native",
      themes: ["GEO", "MIG"],
      summary:
        "In the dry Great Basin and the grasslands of the Great Plains, where farming was difficult, many Native peoples lived in small, mobile groups. They hunted, gathered, and moved with the seasons and the animals they relied on.",
      significance:
        "Shows that the environment limited farming in some regions and produced mobile lifestyles. Later, the arrival of European horses transformed Plains societies.",
    },
    {
      year: "1491",
      title: "Pacific Northwest & California Societies",
      wiki: "Indigenous peoples of the Pacific Northwest Coast",
      era: "native",
      themes: ["GEO", "SOC"],
      summary:
        "Native peoples along the Pacific coast built permanent villages without relying on agriculture, thanks to plentiful fish (especially salmon), sea mammals, and gathered foods like acorns.",
      significance:
        "A key exception to the idea that settled villages require farming: rich natural resources alone could support large, permanent, socially complex communities.",
    },
    {
      year: "1491",
      title: "Northeast, Atlantic Coast & Mississippi Valley Societies",
      wiki: "Cahokia",
      era: "native",
      themes: ["GEO", "SOC", "PCE"],
      key: true,
      summary:
        "In the Northeast and along the Atlantic coast, Native peoples mixed farming (the 'Three Sisters' of maize, beans, and squash) with hunting and gathering, and many lived in permanent villages. In the Mississippi River Valley, earlier Mississippian societies built large towns with earthen mounds, such as Cahokia, with extensive trade networks and powerful leaders.",
      significance:
        "Mixed agriculture and permanent villages created societies with political organization and alliances, such as the Iroquois Confederacy. Shows the wide range of Native ways of life that Europeans would encounter.",
    },
    {
      year: "1491",
      title: "Iroquois Confederacy (Haudenosaunee)",
      wiki: "Iroquois",
      era: "native",
      themes: ["PCE", "SOC"],
      summary:
        "Five Iroquoian-speaking nations in present-day New York—the Mohawk, Oneida, Onondaga, Cayuga, and Seneca—formed a political alliance to keep peace among themselves. Women held important roles, including choosing clan leaders, and families traced descent through the mother's line.",
      significance:
        "An example of a sophisticated Native political system. The Iroquois later became a major power broker between the English and French in the colonial wars.",
    },
    {
      year: "1491",
      title: "Native vs. European Views of Land, Religion & Gender",
      era: "native",
      themes: ["ARC", "SOC", "GEO"],
      key: true,
      summary:
        "Most Native peoples saw land as something used and shared by a community rather than owned as private property, and many had religions that saw spiritual power in the natural world. In many Native societies women farmed and had real authority. Europeans, by contrast, valued private land ownership, Christianity, and male-headed (patriarchal) households.",
      significance:
        "These clashing worldviews explain much of the conflict that followed contact, from land disputes to missionary efforts. A common short-answer and essay comparison.",
    },
    {
      year: "1400s",
      title: "Causes of European Exploration",
      wiki: "Age of Discovery",
      era: "explore",
      themes: ["WOR", "WXT", "PCE"],
      key: true,
      summary:
        "Several changes in Europe made exploration possible: the rise of strong monarchies with money to fund voyages, growing demand for Asian spices and silks, a Renaissance interest in learning, and the printing press, which spread knowledge quickly. Explorers were motivated by 'God, gold, and glory.'",
      significance:
        "Explains why Europe began expanding outward in the late 1400s. Competition among nation-states for wealth and power drove centuries of colonization.",
    },
    {
      year: "1440s–1490s",
      title: "Portuguese Exploration & New Maritime Technology",
      wiki: "Prince Henry the Navigator",
      era: "explore",
      themes: ["WXT", "WOR"],
      summary:
        "Portugal, encouraged by Prince Henry the Navigator, sent ships down the coast of West Africa, trading for gold and enslaved people. New tools—the caravel (a fast, maneuverable ship), the compass, the astrolabe, and better maps—made long ocean voyages possible. Bartolomeu Dias rounded the southern tip of Africa in 1488.",
      significance:
        "Portugal pioneered the Atlantic slave trade and sugar plantations on Atlantic islands, a model that later spread to the Americas. Technology borrowed from other cultures made European expansion possible.",
    },
    {
      year: "1492",
      title: "Columbus's First Voyage",
      wiki: "Voyages of Christopher Columbus",
      imageWiki: "Christopher Columbus",
      era: "explore",
      themes: ["WOR", "GEO", "MIG"],
      key: true,
      summary:
        "Sponsored by Ferdinand and Isabella of Spain—who had just completed the Reconquista by defeating the last Muslim kingdom in Spain—Christopher Columbus sailed west hoping to reach Asia. Instead he reached the Caribbean, where he met the Taíno people.",
      significance:
        "Began lasting contact between Europe and the Americas, launching the Columbian Exchange, Spanish conquest, and the eventual colonization of the Western Hemisphere.",
    },
    {
      year: "1494",
      title: "Treaty of Tordesillas",
      wiki: "Treaty of Tordesillas",
      era: "explore",
      themes: ["WOR", "GEO"],
      key: true,
      summary:
        "With the Pope's support, Spain and Portugal agreed to divide newly discovered lands outside Europe along a north-south line in the Atlantic. Spain got most of the Americas; Portugal got Africa, Asia, and what became Brazil.",
      significance:
        "Explains why Brazil speaks Portuguese while most of Latin America speaks Spanish. Other European powers, like England and France, ignored the treaty, which fueled imperial rivalry.",
    },
    {
      year: "1492–1600",
      title: "The Columbian Exchange",
      wiki: "Columbian exchange",
      era: "spain",
      themes: ["GEO", "WXT", "WOR"],
      key: true,
      summary:
        "Plants, animals, people, and germs moved across the Atlantic. From the Americas came maize, potatoes, tomatoes, tobacco, and cacao. From Europe, Africa, and Asia came horses, cattle, pigs, wheat, sugarcane, and diseases like smallpox and measles.",
      significance:
        "American crops like maize and potatoes boosted Europe's food supply and population growth. American silver and cash crops like sugar fueled European wealth and a shift toward capitalism. Old World livestock and diseases transformed American environments and societies.",
    },
    {
      year: "1492–1600",
      title: "Epidemic Disease & Native Population Collapse",
      wiki: "Population history of the Indigenous peoples of the Americas",
      era: "spain",
      themes: ["GEO", "SOC", "MIG"],
      key: true,
      summary:
        "Native Americans had no immunity to European diseases like smallpox, measles, and influenza. Epidemics spread rapidly, often ahead of the Europeans themselves, killing a large majority of the Native population in many regions within a few generations.",
      significance:
        "Disease was the biggest single factor in European conquest. The loss of Native laborers also pushed Europeans to import enslaved Africans to work their mines and plantations.",
    },
    {
      year: "1503",
      title: "Encomienda System",
      wiki: "Encomienda",
      era: "spain",
      themes: ["WXT", "SOC", "PCE"],
      key: true,
      summary:
        "The Spanish Crown granted colonists the right to demand labor and tribute from Native people in a given area, in exchange for supposedly protecting them and teaching them Christianity. In practice it was brutal forced labor in mines and fields.",
      significance:
        "A clear example of how Spain extracted wealth through coerced Native labor. Criticism of its abuses led to reforms like the New Laws of 1542, and Spain later shifted toward other labor systems, including African slavery.",
    },
    {
      year: "1519–1522",
      title: "Magellan's Expedition Circles the Globe",
      wiki: "Magellan expedition",
      era: "explore",
      themes: ["WOR", "GEO"],
      summary:
        "Ferdinand Magellan led a Spanish expedition that sailed around South America and across the Pacific. Magellan was killed in the Philippines, but one of his ships made it back to Spain, completing the first voyage around the world.",
      significance:
        "Proved the true size of the Earth and that the Americas were separate continents from Asia, encouraging further European exploration and global trade.",
    },
    {
      year: "1519–1521",
      title: "Cortés Conquers the Aztec Empire",
      wiki: "Spanish conquest of the Aztec Empire",
      era: "spain",
      themes: ["WOR", "PCE"],
      key: true,
      summary:
        "Hernán Cortés and a small Spanish force, helped by thousands of Native allies (like the Tlaxcalans) who resented Aztec rule, a translator named La Malinche, and a devastating smallpox epidemic, conquered the Aztec capital of Tenochtitlán.",
      significance:
        "Gave Spain control of central Mexico and its wealth. Shows that conquest depended on Native alliances and disease as much as on Spanish guns, steel, and horses.",
    },
    {
      year: "1532–1533",
      title: "Pizarro Conquers the Inca Empire",
      wiki: "Spanish conquest of the Inca Empire",
      era: "spain",
      themes: ["WOR", "PCE"],
      summary:
        "Francisco Pizarro took advantage of an Inca civil war and smallpox to capture and execute the Inca ruler Atahualpa, beginning the Spanish takeover of the Inca Empire in the Andes.",
      significance:
        "Added the gold and silver of South America to Spain's empire, making Spain the richest power in Europe for a time.",
    },
    {
      year: "1500s",
      title: "Spanish Exploration of North America",
      wiki: "Francisco Vázquez de Coronado",
      era: "spain",
      themes: ["GEO", "WOR"],
      summary:
        "Juan Ponce de León reached Florida (1513), Hernando de Soto explored the Southeast (1539–1542), and Francisco Vásquez de Coronado searched the Southwest for legendary cities of gold (1540–1542). None found the riches they sought.",
      significance:
        "Strengthened Spanish claims to North America and spread disease among Native peoples, but the lack of gold kept Spanish settlement in North America small compared to Mexico and Peru.",
    },
    {
      year: "1500s",
      title: "The Atlantic Slave Trade Expands to the Americas",
      wiki: "Atlantic slave trade",
      era: "spain",
      themes: ["MIG", "WXT", "SOC"],
      key: true,
      summary:
        "As Native populations collapsed, Spanish and Portuguese colonists turned to enslaved Africans to work sugar plantations and mines, especially in the Caribbean and Brazil. Over the following centuries, more than 12 million Africans were forced across the Atlantic.",
      significance:
        "Created a racially based system of slavery that spread throughout the Americas. Enslaved Africans brought their own cultures, which blended with European and Native traditions.",
    },
    {
      year: "1500s",
      title: "The Casta System",
      wiki: "Casta",
      era: "spain",
      themes: ["SOC", "ARC"],
      key: true,
      summary:
        "Spanish colonial society ranked people by their ancestry. Spaniards born in Spain (peninsulares) were at the top, followed by Spaniards born in the Americas (creoles), then people of mixed ancestry (mestizos, mulattoes), with Native people and enslaved Africans at the bottom.",
      significance:
        "Shows how the Spanish Empire, which had relatively few women colonists and much intermarriage, created a rigid racial hierarchy. Compare with the stricter racial separation that developed later in English colonies.",
    },
    {
      year: "1500s",
      title: "Catholic Missions & Religious Conversion",
      wiki: "Spanish missions in the Americas",
      era: "spain",
      themes: ["ARC", "SOC"],
      summary:
        "Spanish priests, especially Franciscans and Dominicans, worked to convert Native people to Catholicism, often destroying Native religious sites. Many Native people blended Catholic practices with their own traditional beliefs.",
      significance:
        "Spreading Christianity was a central goal of Spain's empire. Cultural blending, rather than complete conversion, was a common Native response.",
    },
    {
      year: "1545",
      title: "Silver Mining at Potosí",
      wiki: "Potosí",
      era: "spain",
      themes: ["WXT", "WOR"],
      summary:
        "Spaniards discovered an enormous silver deposit at Potosí in the Andes (present-day Bolivia). Native workers, forced to labor in dangerous conditions, mined huge quantities of silver.",
      significance:
        "American silver flowed to Spain and around the world, paying for Spain's wars and fueling global trade, including with China. It also caused inflation in Europe and shows how the Americas became part of a global economy.",
    },
    {
      year: "1550–1551",
      title: "Valladolid Debate (Las Casas vs. Sepúlveda)",
      wiki: "Valladolid debate",
      era: "spain",
      themes: ["ARC", "SOC", "PCE"],
      key: true,
      summary:
        "Spain held a formal debate over how Native Americans should be treated. Bartolomé de las Casas, a priest who had witnessed Spanish cruelty, argued that Native people were fully human and should be converted peacefully. Juan Ginés de Sepúlveda argued that they were inferior and could be conquered and forced to work.",
      significance:
        "A famous example of European debate over the treatment of Native peoples. Las Casas's writings spread the image of Spanish cruelty. Ironically, some, including Las Casas at first, suggested using enslaved Africans instead, though he later regretted this.",
    },
    {
      year: "1540s–1600s",
      title: "Horses & Guns Transform Native Life",
      era: "spain",
      themes: ["GEO", "WXT", "MIG"],
      summary:
        "Horses brought by the Spanish spread north through trade and capture. Over time, many Plains peoples adopted horses, becoming highly mobile buffalo hunters. Native peoples also traded for guns, metal tools, and cloth.",
      significance:
        "Shows that Native peoples adapted European goods to their own purposes. The horse transformed Plains societies, making some, like the Comanche and Lakota, powerful regional forces later on.",
    },
    {
      year: "1565",
      title: "St. Augustine Founded",
      wiki: "St. Augustine, Florida",
      era: "spain",
      themes: ["MIG", "WOR"],
      summary:
        "Spain founded St. Augustine in Florida as a military outpost to protect its treasure fleets and keep out French rivals.",
      significance:
        "The oldest continuously occupied European settlement in what is now the United States. Shows that Spain's North American colonies were mainly defensive and missionary outposts.",
    },
    {
      year: "1598",
      title: "Oñate's Conquest of New Mexico",
      wiki: "Juan de Oñate",
      era: "spain",
      themes: ["MIG", "PCE", "SOC"],
      summary:
        "Juan de Oñate led Spanish colonists into present-day New Mexico and claimed it for Spain. When the people of Acoma Pueblo resisted, Oñate's forces destroyed the pueblo and punished the survivors severely.",
      significance:
        "Established Spanish rule over the Pueblo peoples through violence, forced labor, and suppression of Native religion—tensions that later exploded in the Pueblo Revolt of 1680.",
    },
    {
      year: "1497–1534",
      title: "English & French Exploration of North America",
      wiki: "John Cabot",
      era: "rivals",
      themes: ["WOR", "GEO"],
      summary:
        "John Cabot sailed for England to Newfoundland (1497). Giovanni da Verrazzano (1524) and Jacques Cartier (1534) sailed for France, exploring the Atlantic coast and the St. Lawrence River.",
      significance:
        "Gave England and France claims to North America and fueled the search for a 'Northwest Passage' to Asia. These claims became the basis for later English and French colonies.",
    },
    {
      year: "1517",
      title: "Protestant Reformation",
      wiki: "Reformation",
      imageWiki: "Martin Luther",
      era: "rivals",
      themes: ["ARC", "WOR"],
      summary:
        "Martin Luther challenged the Catholic Church, starting the Protestant Reformation. England later broke from the Catholic Church under Henry VIII, creating the Church of England.",
      significance:
        "Religious rivalry between Catholic Spain and Protestant England intensified their competition in the Americas. Religious dissent in England later drove groups like the Puritans to emigrate.",
    },
    {
      year: "1585–1590",
      title: "Roanoke, the 'Lost Colony'",
      wiki: "Roanoke Colony",
      era: "rivals",
      themes: ["MIG", "WOR"],
      summary:
        "Sir Walter Raleigh sponsored English attempts to settle Roanoke Island off present-day North Carolina. When supply ships finally returned in 1590 after delays caused by war with Spain, the colonists had vanished, leaving only the word 'CROATOAN' carved on a post.",
      significance:
        "England's first attempt at a permanent colony in North America failed, showing how difficult colonization was without steady funding, supplies, and good relations with Native peoples.",
    },
    {
      year: "1588",
      title: "Defeat of the Spanish Armada",
      wiki: "Spanish Armada",
      era: "rivals",
      themes: ["WOR", "PCE"],
      key: true,
      summary:
        "Spain sent a huge fleet to invade Protestant England. English ships and stormy weather destroyed much of the Armada.",
      significance:
        "Weakened Spain's naval dominance and boosted English confidence, opening the way for England (along with France and the Netherlands) to start colonies in North America in the early 1600s.",
    },
    {
      year: "1550s–1606",
      title: "Joint-Stock Companies & the Push to Colonize",
      wiki: "Virginia Company",
      imageWiki: "Jamestown, Virginia",
      era: "rivals",
      themes: ["WXT", "WOR", "MIG"],
      summary:
        "English merchants formed joint-stock companies, which let many investors pool money and share both the risks and profits of overseas ventures. Meanwhile, England had many landless and unemployed people as landowners enclosed fields for sheep raising.",
      significance:
        "Provided the money (the Virginia Company funded Jamestown in 1607) and the people (poor and landless English who became settlers and indentured servants) for English colonization—leading directly into Period 2.",
    },
  ],
};
