// Unit 6 — Period 6: 1865–1898
// Summaries written for study purposes, organized chronologically.
window.APUSH = window.APUSH || { units: {} };

window.APUSH.units[6] = {
  number: 6,
  title: "1865–1898",
  name: "The Gilded Age: Industrialization, the West, Immigration & Populism",
  examWeight: "10–17%",
  overview:
    "After the Civil War, the United States became the world's leading industrial economy. Railroads, steel, oil, and electricity created enormous wealth and giant corporations run by men like Andrew Carnegie and John D. Rockefeller, whom admirers called 'captains of industry' and critics called 'robber barons.' Mark Twain's label, the 'Gilded Age,' captured the idea of a shiny surface covering deep problems: dangerous factories, crowded tenements, corrupt political machines, and huge gaps between rich and poor. Workers organized unions and struck, often meeting violent resistance. Millions of 'new immigrants' from southern and eastern Europe, along with migrants from the countryside, filled the cities, while Chinese immigrants faced the first federal ban on an ethnic group. In the West, railroads, miners, ranchers, and homesteaders transformed the Great Plains, and the federal government crushed Native resistance and tried to force assimilation. In the South, 'New South' boosters promoted industry while Jim Crow laws stripped away Black rights. Struggling farmers built the Populist movement to challenge railroads, banks, and the gold standard, but its defeat in 1896 confirmed the power of industrial capitalism and set the stage for Progressive reform.",
  bigIdeas: [
    "Technology, railroads, and big business transform the U.S. into an industrial giant, concentrating wealth and power in large corporations and trusts.",
    "Ideas like laissez-faire, Social Darwinism, and the Gospel of Wealth justify inequality, while reformers, unions, and Populists challenge it.",
    "Workers organize (Knights of Labor, AFL) and strike, but government and courts usually side with employers.",
    "New immigration and rapid urbanization reshape cities, spark nativism, and give rise to political machines and settlement houses.",
    "Westward expansion and federal policy destroy Native American independence through war, the destruction of the bison, reservations, and forced assimilation.",
    "Reconstruction's gains are reversed in the South as Jim Crow segregation and disenfranchisement take hold, upheld by the Supreme Court.",
  ],
  eras: [
    { id: "west", label: "Transforming the West", range: "1862–1898" },
    { id: "industry", label: "Industrial Capitalism & Labor", range: "1865–1898" },
    { id: "society", label: "Immigration, Cities & the New South", range: "1865–1898" },
    { id: "politics", label: "Gilded Age Politics & Populism", range: "1865–1898" },
  ],
  events: [
    {
      year: "1869",
      title: "Transcontinental Railroad Completed",
      wiki: "First transcontinental railroad",
      era: "west",
      themes: ["WXT", "GEO", "MIG"],
      key: true,
      summary:
        "The Union Pacific, building west, and the Central Pacific, building east from California, met at Promontory Summit, Utah. The work was done largely by Irish immigrants and Civil War veterans on the Union Pacific and thousands of Chinese immigrants on the Central Pacific, who did some of the most dangerous work. The federal government supported the railroads with huge land grants and loans.",
      significance:
        "Linked the national market from coast to coast, sped settlement of the West, and helped destroy the bison herds Plains nations depended on. Railroads became the first big businesses and a model for corporate organization, and their power later angered farmers.",
    },
    {
      year: "1862–1890s",
      title: "Homesteaders & Settlement of the Great Plains",
      wiki: "Homestead Acts",
      era: "west",
      themes: ["MIG", "GEO", "WXT"],
      summary:
        "Under the Homestead Act and railroad land sales, millions of settlers, including European immigrants and Black 'Exodusters' who left the South for Kansas (1879), moved onto the Great Plains. Farmers faced drought, isolation, and tough sod, using new tools like barbed wire, windmills, and steel plows.",
      significance:
        "Turned the Plains into a major farming region tied to national and world markets. But much of the best land went to railroads and speculators, and dependence on distant markets and credit set up the farmers' revolt of the 1880s–90s.",
    },
    {
      year: "1859–1890s",
      title: "Mining & Cattle Frontiers",
      wiki: "Comstock Lode",
      era: "west",
      themes: ["WXT", "MIG", "GEO"],
      summary:
        "Gold and silver strikes, such as the Comstock Lode in Nevada (1859), created boomtowns that often went bust, and individual prospectors soon gave way to large mining companies. On the open range, cowboys (many of them Black or Mexican vaqueros) drove cattle to railroad towns in Kansas. Barbed wire, harsh winters, and overgrazing ended the open range by the late 1880s.",
      significance:
        "Shows that the West was developed by large companies, eastern investors, and railroads as much as by individuals, challenging the 'rugged individualist' myth. The West was also ethnically diverse, including Mexican Americans who lost land after 1848.",
    },
    {
      year: "1864–1877",
      title: "Plains Wars: Sand Creek to Little Bighorn",
      wiki: "Battle of the Little Bighorn",
      era: "west",
      themes: ["MIG", "GEO", "PCE"],
      key: true,
      summary:
        "As settlers and miners moved onto Native lands, the U.S. Army fought the Lakota Sioux, Cheyenne, Comanche, Apache, Nez Perce, and others. Colorado militia massacred a peaceful Cheyenne and Arapaho camp at Sand Creek (1864). After gold was found in the Black Hills, promised to the Lakota by the Treaty of Fort Laramie (1868), Lakota and Cheyenne warriors led by Sitting Bull and Crazy Horse defeated George Custer at the Little Bighorn (1876).",
      significance:
        "Little Bighorn was a Native victory, but the army soon forced most Plains nations onto reservations; Chief Joseph's Nez Perce were captured in 1877. In 1871 Congress stopped making treaties with Native nations, treating them as wards of the government rather than sovereign nations.",
    },
    {
      year: "1870s–1880s",
      title: "Destruction of the Bison",
      wiki: "Bison hunting",
      era: "west",
      themes: ["GEO", "MIG", "WXT"],
      summary:
        "Commercial hunters, helped by the railroads, killed millions of buffalo for hides and sport. The great herds that once numbered in the tens of millions were nearly wiped out by the late 1880s.",
      significance:
        "The Plains nations relied on the bison for food, shelter, clothing, and tools, so its destruction made independent life on the Plains impossible and forced many onto reservations. A key example of environmental change driving historical change.",
    },
    {
      year: "1879–1881",
      title: "Assimilation: Boarding Schools & A Century of Dishonor",
      wiki: "Carlisle Indian Industrial School",
      imageWiki: "Richard Henry Pratt",
      era: "west",
      themes: ["MIG", "SOC", "ARC"],
      summary:
        "Reformers who saw themselves as 'friends of the Indian' pushed for assimilation rather than extermination. The Carlisle Indian School (1879), founded by Richard Henry Pratt with the motto 'Kill the Indian, save the man,' took Native children from their families, cut their hair, banned their languages, and taught Christianity and farming. Helen Hunt Jackson's A Century of Dishonor (1881) exposed the government's broken treaties.",
      significance:
        "Reflects the shift from military conquest to cultural destruction as federal policy. Jackson's book built public pressure for reform, which led to the Dawes Act.",
    },
    {
      year: "1887",
      title: "Dawes Severalty Act",
      wiki: "Dawes Act",
      imageWiki: "Henry L. Dawes",
      era: "west",
      themes: ["MIG", "PCE", "GEO"],
      key: true,
      summary:
        "The law broke up reservation land held in common by tribes and divided it into individual plots (typically 160 acres per head of household). Native people who accepted allotments and 'adopted the habits of civilized life' could become citizens, and 'surplus' land was sold to white settlers.",
      significance:
        "Meant to turn Native Americans into individual farmers and assimilate them, it instead destroyed tribal structures and cost Native nations most of their remaining land over the next decades. Reversed in 1934 by the Indian Reorganization Act.",
    },
    {
      year: "1890",
      title: "Ghost Dance & Wounded Knee Massacre",
      wiki: "Wounded Knee Massacre",
      era: "west",
      themes: ["MIG", "ARC", "SOC"],
      summary:
        "The Ghost Dance, a spiritual movement promising the return of the bison and the old way of life, spread among the Lakota. Alarmed officials tried to suppress it; Sitting Bull was killed during an arrest, and soon after, U.S. troops killed many Lakota men, women, and children at Wounded Knee Creek, South Dakota.",
      significance:
        "Usually marked as the end of armed Native resistance on the Plains and a symbol of the tragedy of U.S. Indian policy.",
    },
    {
      year: "1890–1893",
      title: "Closing of the Frontier & the Turner Thesis",
      wiki: "Frontier Thesis",
      era: "west",
      themes: ["NAT", "GEO", "ARC"],
      key: true,
      summary:
        "The 1890 Census reported that there was no longer a clear line of frontier settlement. At the 1893 Chicago World's Fair, historian Frederick Jackson Turner argued that the frontier had shaped American democracy, individualism, and character, and that its closing marked the end of an era.",
      significance:
        "Turner's thesis raised worries about where America's energy would go next and was used to support overseas expansion in the 1890s (Unit 7). Historians later criticized it for ignoring Native Americans, Mexicans, women, and the role of the federal government.",
    },
    {
      year: "1870s–1890s",
      title: "Second Industrial Revolution",
      wiki: "Second Industrial Revolution",
      era: "industry",
      themes: ["WXT", "ARC"],
      key: true,
      summary:
        "New technologies and methods transformed production: the Bessemer process made steel cheap, Alexander Graham Bell patented the telephone (1876), and Thomas Edison's Menlo Park lab produced the practical light bulb (1879) and electric power systems. Abundant natural resources, cheap immigrant labor, railroads, and a large national market fueled growth.",
      significance:
        "By the end of the century the U.S. was the world's leading industrial power. Mass production lowered prices and raised living standards for many, but also created giant corporations, dangerous working conditions, and boom-and-bust cycles.",
    },
    {
      year: "1870s–1890s",
      title: "Andrew Carnegie & Vertical Integration",
      wiki: "Andrew Carnegie",
      era: "industry",
      themes: ["WXT"],
      summary:
        "Scottish immigrant Andrew Carnegie built Carnegie Steel into the nation's biggest steel company. He used vertical integration, controlling every stage of production from iron ore mines to railroads to steel mills, which cut costs and let him undersell competitors.",
      significance:
        "Carnegie was a 'rags-to-riches' story and a model of efficient big business. He sold his company to J.P. Morgan in 1901, forming U.S. Steel, the first billion-dollar corporation.",
    },
    {
      year: "1870–1890s",
      title: "Rockefeller, Standard Oil & the Trusts",
      wiki: "Standard Oil",
      era: "industry",
      themes: ["WXT", "PCE"],
      key: true,
      summary:
        "John D. Rockefeller founded Standard Oil in 1870 and used horizontal integration, buying out or crushing competitors in oil refining, to gain control of most of the industry. He pressured railroads for secret rebates and organized a trust, a legal arrangement that put many companies under one board of trustees.",
      significance:
        "Trusts and monopolies let a few companies control whole industries and set prices, leading critics to call such men 'robber barons.' Public anger led to the Sherman Antitrust Act and, later, Progressive muckrakers like Ida Tarbell.",
    },
    {
      year: "1870s–1890s",
      title: "J.P. Morgan & Finance Capitalism",
      wiki: "J. P. Morgan",
      era: "industry",
      themes: ["WXT"],
      summary:
        "Banker J.P. Morgan reorganized struggling railroads and other industries, often merging competitors and placing his partners on their boards. During the Panic of 1893 his bank helped the federal government restore its gold reserves.",
      significance:
        "Showed that bankers and financiers, not just industrialists, held enormous economic power, and that even the government sometimes depended on them. Critics saw this as proof that a 'money power' controlled the country.",
    },
    {
      year: "1870s–1890s",
      title: "Laissez-Faire, Social Darwinism & Horatio Alger",
      wiki: "Social Darwinism",
      era: "industry",
      themes: ["ARC", "WXT"],
      key: true,
      summary:
        "Thinkers like Herbert Spencer and William Graham Sumner applied 'survival of the fittest' to society, arguing that the rich had earned their success and the poor were unfit, so government should not interfere (laissez-faire). Horatio Alger's popular novels told stories of poor boys rising through hard work, luck, and good character.",
      significance:
        "These ideas justified extreme inequality and opposition to regulation, unions, and aid to the poor. They were challenged by the Social Gospel, Henry George, Edward Bellamy, the Populists, and later the Progressives.",
    },
    {
      year: "1889",
      title: "Carnegie's Gospel of Wealth",
      wiki: "The Gospel of Wealth",
      era: "industry",
      themes: ["ARC", "WXT"],
      summary:
        "In his essay 'Wealth,' later known as 'The Gospel of Wealth,' Carnegie argued that the rich had a moral duty to use their fortunes to benefit society, writing that a man who dies rich dies disgraced. He funded libraries, universities, and concert halls.",
      significance:
        "Defended the capitalist system and inequality, but argued the wealthy should act as stewards for the public good. Philanthropy, not government action or higher wages, was his answer to inequality.",
    },
    {
      year: "1879–1888",
      title: "Critics of Industrial Capitalism: George & Bellamy",
      wiki: "Progress and Poverty",
      era: "industry",
      themes: ["ARC", "WXT"],
      summary:
        "Henry George's Progress and Poverty (1879) asked why poverty grew alongside progress and proposed a 'single tax' on land values. Edward Bellamy's novel Looking Backward (1888) imagined a peaceful, cooperative socialist society in the year 2000.",
      significance:
        "Both books were best sellers, showing widespread unease with inequality and monopoly. They influenced Populists, socialists, and Progressive reformers.",
    },
    {
      year: "1869–1886",
      title: "Knights of Labor",
      wiki: "Knights of Labor",
      era: "industry",
      themes: ["WXT", "SOC"],
      summary:
        "Founded in 1869 and led in the 1880s by Terence Powderly, the Knights of Labor welcomed nearly all workers, skilled and unskilled, women, and Black workers (though not Chinese workers). It sought an eight-hour day, an end to child labor, and cooperative ownership to replace the wage system.",
      significance:
        "Grew rapidly in the mid-1880s, then collapsed after being unfairly blamed for the Haymarket bombing. Its decline opened the way for the more narrowly focused AFL.",
    },
    {
      year: "1877",
      title: "Great Railroad Strike",
      wiki: "Great Railroad Strike of 1877",
      era: "industry",
      themes: ["WXT", "SOC", "PCE"],
      summary:
        "During the depression that followed the Panic of 1873, wage cuts on the Baltimore and Ohio Railroad sparked a strike that spread across the country, shutting down rail lines and leading to riots in cities like Pittsburgh. President Hayes sent federal troops to restore order, and many people were killed.",
      significance:
        "The first nationwide strike and the first major use of federal troops against strikers. It showed both the growing power of labor and the government's willingness to side with business.",
    },
    {
      year: "1886",
      title: "Haymarket Affair & the Founding of the AFL",
      wiki: "Haymarket affair",
      era: "industry",
      themes: ["WXT", "SOC"],
      key: true,
      summary:
        "At a Chicago rally supporting the eight-hour day, someone threw a bomb that killed police officers, and police fired into the crowd. Eight anarchists were convicted with little evidence, and several were executed. The same year, Samuel Gompers founded the American Federation of Labor (AFL), a federation of skilled craft unions.",
      significance:
        "Haymarket linked unions with violence and radicalism in the public mind and helped destroy the Knights of Labor. The AFL focused on 'bread and butter' goals (wages, hours, conditions) for skilled workers and survived, but it largely excluded unskilled workers, women, Black workers, and immigrants.",
    },
    {
      year: "1892",
      title: "Homestead Strike",
      wiki: "Homestead strike",
      era: "industry",
      themes: ["WXT", "SOC"],
      summary:
        "At Carnegie's Homestead steel works near Pittsburgh, manager Henry Clay Frick cut wages and locked out the union. A gun battle broke out between strikers and Pinkerton guards hired by the company, and the state militia was then sent in to break the strike.",
      significance:
        "Crushed one of the strongest unions of the time and kept the steel industry largely non-union for decades. Damaged Carnegie's image as a friend of workers.",
    },
    {
      year: "1894",
      title: "Pullman Strike & In re Debs",
      wiki: "Pullman Strike",
      era: "industry",
      themes: ["WXT", "PCE", "SOC"],
      key: true,
      summary:
        "When the Pullman Palace Car Company cut wages but not the rents in its company town, workers struck. Eugene V. Debs's American Railway Union supported them by refusing to handle Pullman cars, paralyzing rail traffic. President Cleveland got a court injunction and sent federal troops, claiming the strike blocked the U.S. mail; Debs was jailed, and in In re Debs (1895) the Supreme Court upheld the injunction.",
      significance:
        "Showed that the federal government and courts would use injunctions and troops to break strikes. Debs became a socialist and later ran for president several times.",
    },
    {
      year: "1890",
      title: "Sherman Antitrust Act",
      wiki: "Sherman Antitrust Act",
      imageWiki: "John Sherman",
      era: "industry",
      themes: ["PCE", "WXT"],
      key: true,
      summary:
        "Congress outlawed any 'combination in restraint of trade,' aiming at monopolies and trusts. The law's vague wording made it hard to enforce, and in United States v. E.C. Knight Co. (1895) the Supreme Court ruled that manufacturing was not commerce, letting the sugar trust stand.",
      significance:
        "The first federal antitrust law. Early on it was used more against labor unions than against corporations, but it became a powerful tool under Progressive presidents like Theodore Roosevelt.",
    },
    {
      year: "1880s–1890s",
      title: "The New Immigration & Ellis Island",
      wiki: "Ellis Island",
      era: "society",
      themes: ["MIG", "SOC"],
      key: true,
      summary:
        "Immigration shifted from northern and western Europe toward southern and eastern Europe: Italians, Poles, Russian and Eastern European Jews, Greeks, and others. Many fled poverty or religious persecution (such as anti-Jewish pogroms in Russia) and were drawn by industrial jobs. Ellis Island in New York Harbor opened in 1892 to process arrivals.",
      significance:
        "The 'new immigrants' were often Catholic, Orthodox, or Jewish, spoke little English, and settled in crowded urban ethnic neighborhoods, which fueled nativism. They supplied much of the labor for American industry and transformed city culture.",
    },
    {
      year: "1882",
      title: "Chinese Exclusion Act",
      wiki: "Chinese Exclusion Act",
      imageWiki: "Angel Island Immigration Station",
      era: "society",
      themes: ["MIG", "PCE", "SOC"],
      key: true,
      summary:
        "After years of anti-Chinese agitation and violence in the West, especially among white workers who blamed Chinese immigrants for low wages, Congress banned Chinese laborers from entering the U.S. and barred Chinese immigrants from becoming citizens.",
      significance:
        "The first federal law to ban immigration based on nationality or ethnicity. It was renewed and made permanent and not repealed until 1943, and it set a precedent for the immigration quotas of the 1920s.",
    },
    {
      year: "1887",
      title: "Nativism & the American Protective Association",
      wiki: "American Protective Association",
      era: "society",
      themes: ["MIG", "SOC", "PCE"],
      summary:
        "The American Protective Association, founded in 1887, was an anti-Catholic group whose members pledged not to hire, vote for, or join strikes with Catholics. Other nativists pushed for literacy tests to limit immigration from southern and eastern Europe.",
      significance:
        "Reflects ongoing fears that immigrants threatened American jobs, Protestant culture, and democracy, building on the Know-Nothings of the 1850s and leading to the immigration restrictions of the 1920s.",
    },
    {
      year: "1870s–1890s",
      title: "Urbanization & Tenement Life",
      wiki: "How the Other Half Lives",
      era: "society",
      themes: ["SOC", "MIG", "GEO"],
      summary:
        "Immigrants and rural Americans, both white and Black, poured into cities for factory jobs. Cities grew upward with skyscrapers and outward with streetcars, which let the middle class move to suburbs. The poor crowded into tenements with little light, air, or sanitation. Jacob Riis's photographs and book How the Other Half Lives (1890) exposed these conditions.",
      significance:
        "Rapid urban growth created problems (disease, fire, crime, poverty) that local governments struggled to handle, opening the door for political machines and reformers. Riis's work was an early example of the muckraking journalism of the Progressive Era.",
    },
    {
      year: "1860s–1890s",
      title: "Political Machines & Boss Tweed",
      wiki: "Tammany Hall",
      imageWiki: "William M. Tweed",
      era: "society",
      themes: ["PCE", "MIG"],
      key: true,
      summary:
        "City political machines, like New York's Tammany Hall under William 'Boss' Tweed, traded jobs, housing help, and other favors to immigrants in exchange for votes. Machines built roads, sewers, and other public works, but their bosses also stole huge sums through graft and kickbacks. Thomas Nast's cartoons helped bring Tweed down, and he was convicted in 1873.",
      significance:
        "Machines provided a kind of social welfare that governments did not, which explains their popularity with immigrants. Their corruption fueled reform movements in the Progressive Era.",
    },
    {
      year: "1889",
      title: "Hull House & the Settlement House Movement",
      wiki: "Hull House",
      era: "society",
      themes: ["SOC", "MIG"],
      key: true,
      summary:
        "Jane Addams and Ellen Gates Starr opened Hull House in a Chicago immigrant neighborhood. Mostly college-educated middle-class women lived there and offered English and citizenship classes, child care, health services, and cultural programs. Hundreds of other settlement houses followed.",
      significance:
        "Gave educated women a new public role and helped train a generation of reformers who later pushed for child labor laws, workplace safety, and women's suffrage in the Progressive Era.",
    },
    {
      year: "1880s–1890s",
      title: "The Social Gospel",
      wiki: "Social Gospel",
      imageWiki: "Walter Rauschenbusch",
      era: "society",
      themes: ["ARC", "SOC"],
      summary:
        "Protestant ministers such as Walter Rauschenbusch and Washington Gladden argued that Christians must apply their faith to social problems like poverty, slums, and unfair labor conditions. Groups like the Salvation Army and the YMCA also worked to help the urban poor.",
      significance:
        "Rejected Social Darwinism and motivated many reformers. A bridge between the religious reform tradition of the Second Great Awakening and the Progressive movement.",
    },
    {
      year: "1874–1890",
      title: "Women's Activism: WCTU & NAWSA",
      wiki: "Woman's Christian Temperance Union",
      imageWiki: "Frances Willard",
      era: "society",
      themes: ["SOC", "PCE"],
      summary:
        "The Woman's Christian Temperance Union (founded 1874), led by Frances Willard, became the largest women's organization in the country, campaigning against alcohol and for many other reforms, including women's suffrage. In 1890 the two rival suffrage groups merged into the National American Woman Suffrage Association (NAWSA). The same year, Wyoming became the first state with full women's suffrage.",
      significance:
        "Women used clubs and reform groups to gain public influence before they had the vote. Suffrage advanced first in Western states, setting the stage for the 19th Amendment (1920).",
    },
    {
      year: "1880s",
      title: "The New South",
      wiki: "New South",
      imageWiki: "Henry W. Grady",
      era: "society",
      themes: ["WXT", "SOC", "GEO"],
      summary:
        "Atlanta newspaper editor Henry Grady promoted a 'New South' of factories, railroads, and cities instead of dependence on cotton. Textile mills, tobacco processing (James B. Duke), and the steel industry in Birmingham grew.",
      significance:
        "Industry did grow, but the South stayed mostly poor, rural, and dependent on Northern capital, with most Black and many white farmers trapped in sharecropping. The 'New South' vision also depended on keeping cheap labor and white supremacy.",
    },
    {
      year: "1877–1890s",
      title: "Jim Crow Laws & Disenfranchisement",
      wiki: "Jim Crow laws",
      era: "society",
      themes: ["SOC", "PCE"],
      key: true,
      summary:
        "After Reconstruction, Southern states passed laws segregating Black people in schools, transportation, and public places. Beginning with Mississippi in 1890, they used poll taxes, literacy tests, and later grandfather clauses to keep Black men from voting without directly violating the 15th Amendment. In the Civil Rights Cases (1883), the Supreme Court struck down the Civil Rights Act of 1875, ruling that the 14th Amendment did not cover private discrimination.",
      significance:
        "Created a system of legal white supremacy that lasted until the civil rights movement of the 1950s–60s. Black voter registration in the South collapsed, and the Solid South became a one-party Democratic region.",
    },
    {
      year: "1892",
      title: "Ida B. Wells & the Anti-Lynching Campaign",
      wiki: "Ida B. Wells",
      era: "society",
      themes: ["SOC", "PCE"],
      summary:
        "Journalist Ida B. Wells investigated lynchings and showed that they were usually not punishments for crimes but tools of terror against Black people who were economically successful or challenged white supremacy. After publishing her findings in pamphlets like Southern Horrors (1892), she was forced to leave Memphis but continued her campaign nationally and abroad.",
      significance:
        "Brought national and international attention to lynching. Wells later helped found the NAACP (1909), linking Gilded Age activism to the civil rights movement.",
    },
    {
      year: "1895",
      title: "Booker T. Washington's Atlanta Compromise",
      wiki: "Atlanta compromise",
      imageWiki: "Booker T. Washington",
      era: "society",
      themes: ["SOC", "ARC"],
      key: true,
      summary:
        "Booker T. Washington, founder of the Tuskegee Institute (1881), gave a speech in Atlanta urging Black Americans to focus on vocational education, hard work, and economic progress rather than demanding immediate social equality and political rights. White leaders praised it widely.",
      significance:
        "Represents an accommodationist strategy under Jim Crow. W.E.B. Du Bois later challenged Washington, demanding full civil rights and higher education (The Souls of Black Folk, 1903). A common comparison on the exam.",
    },
    {
      year: "1896",
      title: "Plessy v. Ferguson",
      wiki: "Plessy v. Ferguson",
      imageWiki: "Albion W. Tourgée",
      era: "society",
      themes: ["SOC", "PCE"],
      key: true,
      summary:
        "Homer Plessy, a man of mixed racial ancestry, deliberately sat in a whites-only railroad car to challenge a Louisiana segregation law. The Supreme Court ruled that segregation was legal as long as facilities were 'separate but equal.' Justice John Marshall Harlan dissented, writing that 'our Constitution is color-blind.'",
      significance:
        "Gave constitutional approval to Jim Crow segregation for nearly 60 years. In practice, Black facilities were almost never equal. Overturned by Brown v. Board of Education (1954).",
    },
    {
      year: "1870s–1890s",
      title: "Gilded Age Politics: Stalemate & Patronage",
      wiki: "Gilded Age",
      era: "politics",
      themes: ["PCE"],
      summary:
        "Mark Twain and Charles Dudley Warner's novel The Gilded Age (1873) gave the era its name. Elections were extremely close, voter turnout was very high, and control of Congress often switched. Republicans 'waved the bloody shirt' to remind voters of the Civil War, while both parties fought over the tariff, money, and patronage jobs. Presidents from Hayes to Harrison were relatively weak.",
      significance:
        "Close competition and a laissez-faire outlook meant the federal government did little to address the problems of industrialization, which frustrated farmers and workers and led to third parties like the Populists.",
    },
    {
      year: "1881–1883",
      title: "Garfield's Assassination & the Pendleton Act",
      wiki: "Pendleton Civil Service Reform Act",
      imageWiki: "James A. Garfield",
      era: "politics",
      themes: ["PCE"],
      key: true,
      summary:
        "President James Garfield was shot in 1881 by Charles Guiteau, a disappointed office seeker, and died weeks later. His successor, Chester Arthur, surprised many by supporting the Pendleton Civil Service Act (1883), which required some federal jobs to be filled by competitive exams rather than political loyalty.",
      significance:
        "Began replacing the spoils system with a merit-based civil service. With fewer jobs to hand out, parties relied more on donations from big business.",
    },
    {
      year: "1867–1877",
      title: "The Grange & Munn v. Illinois",
      wiki: "National Grange of the Order of Patrons of Husbandry",
      era: "politics",
      themes: ["WXT", "PCE", "SOC"],
      summary:
        "Oliver Kelley founded the Grange (Patrons of Husbandry) in 1867 as a social and educational group for farmers. It became political, fighting high railroad shipping rates and grain storage fees, and pushed several Midwestern states to pass 'Granger laws' regulating them. In Munn v. Illinois (1877), the Supreme Court upheld state regulation of businesses that served the public interest.",
      significance:
        "Farmers' first major organized challenge to corporate power. It led to the Farmers' Alliances and the Populist Party.",
    },
    {
      year: "1886–1887",
      title: "Wabash Case & the Interstate Commerce Act",
      wiki: "Interstate Commerce Act of 1887",
      era: "politics",
      themes: ["PCE", "WXT"],
      summary:
        "In Wabash v. Illinois (1886), the Supreme Court ruled that states could not regulate railroad rates for traffic crossing state lines, since only Congress could regulate interstate commerce. Congress responded with the Interstate Commerce Act (1887), banning rebates and unfair pricing and creating the Interstate Commerce Commission (ICC).",
      significance:
        "The ICC was the first federal regulatory agency. It was weak at first, often losing in the courts, but it set a precedent for federal regulation of business strengthened in the Progressive Era.",
    },
    {
      year: "1873–1890",
      title: "The Money Question: Gold vs. Silver",
      wiki: "Free silver",
      era: "politics",
      themes: ["WXT", "PCE"],
      summary:
        "In 1873 Congress stopped coining silver, which silver supporters called the 'Crime of '73.' Indebted farmers wanted inflation through 'free silver' (unlimited coinage of silver) or greenbacks, which would raise crop prices and make debts easier to repay. Bankers and creditors in the Northeast favored the gold standard. Compromise laws like the Bland-Allison Act (1878) and the Sherman Silver Purchase Act (1890) allowed limited silver purchases.",
      significance:
        "The money supply was one of the most divisive issues of the era, pitting debtors against creditors and the West and South against the Northeast. It came to a head in the election of 1896.",
    },
    {
      year: "1892",
      title: "Farmers' Alliances & the Populist (People's) Party",
      wiki: "People's Party (United States)",
      imageWiki: "William Jennings Bryan",
      era: "politics",
      themes: ["PCE", "WXT", "SOC"],
      key: true,
      summary:
        "Farmers' Alliances in the South and West, including a separate Colored Farmers' Alliance, formed cooperatives and then a national political party. The Populists' Omaha Platform (1892) called for free coinage of silver, a graduated income tax, government ownership of railroads and telegraphs, direct election of senators, and an eight-hour workday. Their candidate, James Weaver, won several Western states.",
      significance:
        "The biggest third-party challenge of the era, trying to unite farmers and workers against corporations and banks. Many of its ideas, such as the income tax and direct election of senators, were adopted in the Progressive Era (16th and 17th Amendments).",
    },
    {
      year: "1893–1894",
      title: "Panic of 1893 & Coxey's Army",
      wiki: "Panic of 1893",
      era: "politics",
      themes: ["WXT", "PCE"],
      summary:
        "Railroad overbuilding and bank failures caused the worst depression the nation had yet seen, with very high unemployment. President Cleveland stuck to the gold standard and had the Sherman Silver Purchase Act repealed. Jacob Coxey led a march of unemployed men, 'Coxey's Army,' to Washington, D.C., demanding federal jobs on public works; Coxey was arrested for walking on the Capitol lawn.",
      significance:
        "The depression discredited Cleveland's Democrats, fueled labor unrest like the Pullman Strike, and set up the battle over silver in 1896. Coxey's call for federal work programs anticipated New Deal ideas.",
    },
    {
      year: "1896",
      title: "Election of 1896: McKinley vs. Bryan",
      wiki: "1896 United States presidential election",
      imageWiki: "William McKinley",
      era: "politics",
      themes: ["PCE", "WXT"],
      key: true,
      summary:
        "The Democrats nominated William Jennings Bryan after his 'Cross of Gold' speech attacking the gold standard, and the Populists endorsed him too. Republican William McKinley, whose campaign was run by businessman Mark Hanna and heavily funded by corporations, defended the gold standard and a high tariff. McKinley won by carrying the industrial Northeast and Midwest, including many urban workers.",
      significance:
        "A realigning election that began a long period of Republican dominance. By joining the Democrats, the Populists lost their separate identity and faded as a party. It confirmed the triumph of industrial capitalism, though many Populist goals lived on in the Progressive movement.",
    },
  ],
};
