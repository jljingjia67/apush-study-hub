// Unit 8 — Period 8: 1945–1980
// Summaries written for study purposes, organized chronologically.
window.APUSH = window.APUSH || { units: {} };

window.APUSH.units[8] = {
  number: 8,
  title: "1945–1980",
  name: "The Cold War, the Affluent Society & the Age of Movements",
  examWeight: "10–17%",
  overview:
    "After World War II the United States emerged as the world's leading economic and military power, and it spent the next three decades locked in a Cold War with the Soviet Union. The policy of containment shaped everything from the Marshall Plan and NATO to hot wars in Korea and Vietnam, while fear of communism at home fueled the Second Red Scare. A long postwar boom built the suburbs, the baby boom, the interstate highways, and the Sun Belt, but it also left many Americans out. African Americans led a civil rights movement that used courts, boycotts, sit-ins, and marches to win landmark federal laws, and their example inspired women, Latinos, Native Americans, gay Americans, and environmentalists to demand change. Lyndon Johnson's Great Society marked the high point of postwar liberalism, but the Vietnam War, urban unrest, and a growing conservative backlash split the nation. By the 1970s, Watergate, defeat in Vietnam, the energy crisis, and stagflation had shaken Americans' trust in government and set the stage for a conservative resurgence.",
  bigIdeas: [
    "Containment of communism drives U.S. foreign policy, producing alliances, an arms race, covert action, and wars in Korea and Vietnam.",
    "Cold War fears at home lead to the Second Red Scare and debates over how to balance security with civil liberties.",
    "Postwar prosperity creates a large middle class, suburbs, and the Sun Belt, while poverty and discrimination persist.",
    "The civil rights movement wins major legal and legislative victories and inspires movements for women, Latinos, Native Americans, gay Americans, and the environment.",
    "Liberalism peaks with the Great Society, then faces challenges from the New Left and a rising conservative movement.",
    "Vietnam, Watergate, and economic troubles in the 1970s weaken public trust in government and its institutions.",
  ],
  eras: [
    { id: "coldwar", label: "Early Cold War", range: "1945–1953" },
    { id: "boom", label: "Eisenhower Years & the Postwar Boom", range: "1945–1960" },
    { id: "civilrights", label: "The Civil Rights Movement", range: "1948–1968" },
    { id: "sixties", label: "Kennedy, Johnson & Vietnam", range: "1960–1968" },
    { id: "seventies", label: "Nixon, New Movements & the 1970s", range: "1968–1980" },
  ],
  events: [
    {
      year: "1945–1946",
      title: "Origins of the Cold War",
      era: "coldwar",
      themes: ["WOR"],
      wiki: "Origins of the Cold War",
      imageWiki: "Potsdam Conference",
      summary:
        "As World War II ended, the U.S. and the Soviet Union disagreed over the future of Eastern Europe, where Stalin installed communist governments despite promises of free elections. The United Nations was founded in 1945, but in 1946 Winston Churchill warned that an 'iron curtain' had descended across Europe, and diplomat George Kennan's 'Long Telegram' argued that Soviet expansion had to be firmly resisted.",
      significance:
        "Kennan's ideas became the policy of containment, the foundation of U.S. foreign policy for the entire Cold War. The split between a capitalist West and a communist East shaped nearly every event in this unit.",
    },
    {
      year: "1947",
      title: "Truman Doctrine",
      era: "coldwar",
      themes: ["WOR", "PCE"],
      key: true,
      wiki: "Truman Doctrine",
      imageWiki: "Harry S. Truman",
      summary:
        "President Truman asked Congress for aid to Greece and Turkey, which faced communist pressure. He declared that the U.S. would support free peoples resisting takeover by armed minorities or outside pressure.",
      significance:
        "The first major statement of containment. It committed the U.S. to an active global role, a sharp break from its pre-World War II tradition of avoiding foreign entanglements.",
    },
    {
      year: "1947",
      title: "National Security Act",
      era: "coldwar",
      themes: ["PCE", "WOR"],
      wiki: "National Security Act of 1947",
      imageWiki: "The Pentagon",
      summary:
        "Congress reorganized the military under a single Department of Defense and created the National Security Council (NSC) and the Central Intelligence Agency (CIA).",
      significance:
        "Built the permanent national security state of the Cold War. The CIA would later carry out covert operations abroad, such as the coups in Iran and Guatemala.",
    },
    {
      year: "1948",
      title: "Marshall Plan",
      era: "coldwar",
      themes: ["WOR", "WXT"],
      key: true,
      wiki: "Marshall Plan",
      imageWiki: "George C. Marshall",
      summary:
        "Proposed by Secretary of State George Marshall in 1947 and funded by Congress in 1948, the plan sent roughly $13 billion in economic aid to rebuild war-torn Western Europe. The Soviet Union refused to let Eastern European countries take part.",
      significance:
        "Economic containment: a prosperous Western Europe was less likely to turn to communism, and it became a strong trading partner for the U.S. It deepened the division of Europe into two blocs.",
    },
    {
      year: "1948–1949",
      title: "Berlin Airlift",
      era: "coldwar",
      themes: ["WOR"],
      wiki: "Berlin Blockade",
      summary:
        "The Soviets blockaded West Berlin, cutting off road and rail access to the city, which sat deep inside Soviet-controlled East Germany. The U.S. and Britain flew in food, fuel, and supplies for about a year until the Soviets lifted the blockade.",
      significance:
        "A major early Cold War test that the West won without fighting. It led directly to the division of Germany into two separate countries and to the creation of NATO.",
    },
    {
      year: "1949",
      title: "NATO Formed",
      era: "coldwar",
      themes: ["WOR"],
      key: true,
      wiki: "NATO",
      imageWiki: "North Atlantic Treaty",
      summary:
        "The U.S., Canada, and Western European nations formed the North Atlantic Treaty Organization, agreeing that an attack on one member would be treated as an attack on all. The Soviet bloc answered with the Warsaw Pact in 1955.",
      significance:
        "The first peacetime military alliance in U.S. history, ending the tradition of avoiding 'entangling alliances' dating back to Washington's Farewell Address. Military containment of the Soviet Union in Europe.",
    },
    {
      year: "1949–1950",
      title: "Soviet Atomic Bomb, Chinese Revolution & NSC-68",
      era: "coldwar",
      themes: ["WOR", "PCE"],
      wiki: "NSC 68",
      imageWiki: "Dean Acheson",
      summary:
        "In 1949 the Soviet Union tested its first atomic bomb, ending the U.S. nuclear monopoly, and Mao Zedong's communists won the Chinese Civil War. In response, a 1950 National Security Council report (NSC-68) called for a massive military buildup to contain communism worldwide.",
      significance:
        "These shocks intensified the arms race (the U.S. went on to develop the hydrogen bomb) and fed fears of communist infiltration at home. NSC-68 helped turn containment into a global, heavily militarized policy.",
    },
    {
      year: "1950–1953",
      title: "Korean War",
      era: "coldwar",
      themes: ["WOR", "PCE"],
      key: true,
      wiki: "Korean War",
      summary:
        "Communist North Korea invaded South Korea in 1950. U.S.-led United Nations forces under General Douglas MacArthur pushed north, but China entered the war and drove them back. Truman fired MacArthur for publicly challenging his policy, and an armistice in 1953 left Korea divided near the 38th parallel.",
      significance:
        "The first armed conflict of containment and an example of 'limited war' fought to avoid a wider nuclear conflict. Truman's firing of MacArthur reaffirmed civilian control of the military. The war also sped up the U.S. military buildup called for by NSC-68.",
    },
    {
      year: "1947–1954",
      title: "Second Red Scare & McCarthyism",
      era: "coldwar",
      themes: ["PCE", "NAT"],
      key: true,
      wiki: "McCarthyism",
      summary:
        "Fear of communist spies led to Truman's loyalty review program for federal workers, House Un-American Activities Committee (HUAC) hearings on Hollywood, and the high-profile cases of Alger Hiss and Julius and Ethel Rosenberg. Senator Joseph McCarthy claimed without evidence that communists filled the State Department, until televised Army-McCarthy hearings in 1954 exposed his tactics and the Senate censured him.",
      significance:
        "Shows how Cold War fears threatened civil liberties at home: many people lost jobs over accusations or past associations. 'McCarthyism' became a term for reckless accusations, and the era pressured Americans toward political conformity.",
    },
    {
      year: "1947–1949",
      title: "Taft-Hartley Act & Truman's Fair Deal",
      era: "coldwar",
      themes: ["PCE", "WXT"],
      wiki: "Fair Deal",
      summary:
        "A Republican Congress passed the Taft-Hartley Act over Truman's veto, limiting union power by banning closed shops and letting states pass 'right-to-work' laws. Truman won a surprise victory in 1948 despite splits in his party from Southern 'Dixiecrats' (Strom Thurmond) and Progressives (Henry Wallace), but Congress rejected most of his Fair Deal, such as national health insurance.",
      significance:
        "Shows the limits of extending the New Deal after the war and the start of organized labor's long decline in power. The Dixiecrat revolt over civil rights was an early sign of the South's eventual break from the Democratic Party.",
    },
    {
      year: "1953–1961",
      title: "Eisenhower's New Look & Covert Action",
      era: "boom",
      themes: ["WOR", "PCE"],
      wiki: "New Look (policy)",
      summary:
        "Eisenhower relied on nuclear weapons ('massive retaliation') to deter the Soviets more cheaply than large ground forces, and Secretary of State John Foster Dulles practiced 'brinkmanship.' The CIA helped overthrow governments seen as threats to U.S. interests in Iran (1953) and Guatemala (1954). In his 1961 Farewell Address, Eisenhower warned against the growing influence of the 'military-industrial complex.'",
      significance:
        "Containment expanded into covert action in the developing world, creating resentments that lasted for decades (especially in Iran). The arms race grew, and Eisenhower's warning is a frequent exam source about the permanent defense industry.",
    },
    {
      year: "1954",
      title: "Dien Bien Phu, Geneva Accords & the Domino Theory",
      era: "boom",
      themes: ["WOR"],
      wiki: "Battle of Dien Bien Phu",
      summary:
        "Vietnamese nationalists led by communist Ho Chi Minh defeated France at Dien Bien Phu, ending French colonial rule. The Geneva Accords temporarily divided Vietnam at the 17th parallel. Eisenhower argued that if one country fell to communism, its neighbors would fall like dominoes, and the U.S. backed the anti-communist government of South Vietnam.",
      significance:
        "The roots of U.S. involvement in Vietnam. The domino theory justified deepening commitments under Kennedy and Johnson.",
    },
    {
      year: "1946–1964",
      title: "Baby Boom & Suburbanization",
      era: "boom",
      themes: ["MIG", "SOC", "WXT"],
      key: true,
      wiki: "Levittown, New York",
      imageWiki: "Levittown, Pennsylvania",
      summary:
        "Birth rates soared after the war, and millions of families moved to new suburbs like Levittown, New York, built with mass-production methods. The GI Bill and federal mortgage programs (FHA and VA loans) helped returning veterans buy homes and attend college.",
      significance:
        "Created a large, consumer-driven middle class and a culture centered on the nuclear family. But redlining and restrictive covenants largely kept Black families out of the suburbs, while 'white flight' left cities poorer and more segregated, setting up later urban crises.",
    },
    {
      year: "1956",
      title: "Federal-Aid Highway Act",
      era: "boom",
      themes: ["WXT", "GEO", "MIG"],
      wiki: "Federal-Aid Highway Act of 1956",
      imageWiki: "Interstate Highway System",
      summary:
        "Eisenhower signed a law funding a vast interstate highway system, justified partly as a way to move troops and evacuate cities in a nuclear war.",
      significance:
        "The largest public works project in U.S. history. It accelerated suburbanization and car culture, helped the trucking industry, and contributed to the decline of public transit and inner cities.",
    },
    {
      year: "1945–1980",
      title: "Rise of the Sun Belt",
      era: "boom",
      themes: ["MIG", "GEO", "WXT"],
      wiki: "Sun Belt",
      imageWiki: "Phoenix, Arizona",
      summary:
        "Americans moved in large numbers to the South and Southwest, drawn by defense and aerospace jobs, cheaper land, lower taxes, weaker unions, and air conditioning. States like California, Texas, Arizona, and Florida grew rapidly.",
      significance:
        "Shifted population, economic power, and congressional seats away from the Northeast and Midwest. The Sun Belt became a base for the growing conservative movement.",
    },
    {
      year: "1957",
      title: "Sputnik & the Space Race",
      era: "boom",
      themes: ["WOR", "WXT"],
      key: true,
      wiki: "Sputnik 1",
      summary:
        "The Soviet Union launched Sputnik, the first artificial satellite, shocking Americans who feared they were falling behind in science and missile technology. Congress created NASA (1958) and passed the National Defense Education Act (1958) to fund math, science, and foreign-language education.",
      significance:
        "Extended the Cold War into science, education, and space, eventually leading to the 1969 moon landing. Shows how Cold War competition expanded the federal government's role in education and research.",
    },
    {
      year: "1950s",
      title: "Mass Culture, Conformity & Its Critics",
      era: "boom",
      themes: ["ARC", "SOC"],
      wiki: "Beat Generation",
      summary:
        "Television spread a shared national culture, and religious participation rose (\"under God\" was added to the Pledge of Allegiance in 1954). Critics pushed back against pressure to conform: Beat writers such as Jack Kerouac and Allen Ginsberg rejected middle-class values, and rock and roll, drawing on Black musical traditions, created a distinct youth culture.",
      significance:
        "The image of 1950s consensus and conformity hid real tensions. The Beats and youth culture foreshadowed the 1960s counterculture, while the idealized suburban housewife set up the feminist critique of the 1960s.",
    },
    {
      year: "1948",
      title: "Truman Desegregates the Armed Forces",
      era: "civilrights",
      themes: ["SOC", "PCE"],
      wiki: "Executive Order 9981",
      summary:
        "Truman issued Executive Order 9981 ordering equal treatment in the military, which led to desegregation of the armed forces. He also created a presidential committee on civil rights.",
      significance:
        "An early federal step on civil rights, influenced by Black veterans' service in World War II and by Cold War pressure to answer Soviet criticism of American racism.",
    },
    {
      year: "1954",
      title: "Brown v. Board of Education",
      era: "civilrights",
      themes: ["SOC", "PCE"],
      key: true,
      wiki: "Brown v. Board of Education",
      imageWiki: "Thurgood Marshall",
      summary:
        "In a unanimous decision led by Chief Justice Earl Warren, the Supreme Court ruled that segregated public schools were 'inherently unequal.' NAACP lawyer Thurgood Marshall argued the case. A follow-up ruling ordered desegregation 'with all deliberate speed.'",
      significance:
        "Overturned the 'separate but equal' doctrine of Plessy v. Ferguson (1896) and gave the civil rights movement a major legal victory. Many Southern leaders responded with 'massive resistance,' including the Southern Manifesto (1956).",
    },
    {
      year: "1955–1956",
      title: "Montgomery Bus Boycott",
      era: "civilrights",
      themes: ["SOC"],
      key: true,
      wiki: "Montgomery bus boycott",
      summary:
        "After Rosa Parks was arrested for refusing to give up her bus seat to a white passenger, Black residents of Montgomery, Alabama, boycotted the city buses for over a year. The boycott ended after the courts ruled bus segregation unconstitutional.",
      significance:
        "Showed the power of organized, nonviolent mass protest and made Martin Luther King Jr. a national leader. King and other ministers then formed the Southern Christian Leadership Conference (SCLC) in 1957.",
    },
    {
      year: "1957",
      title: "Little Rock Nine",
      era: "civilrights",
      themes: ["SOC", "PCE"],
      wiki: "Little Rock Nine",
      summary:
        "Arkansas Governor Orval Faubus used the National Guard to block nine Black students from entering Little Rock's Central High School. Eisenhower sent federal troops to protect the students and enforce desegregation.",
      significance:
        "A clash between federal authority and states' rights. Even a reluctant president would use force to uphold federal court orders, but school desegregation in the South remained slow for years.",
    },
    {
      year: "1960",
      title: "Greensboro Sit-ins & SNCC",
      era: "civilrights",
      themes: ["SOC"],
      wiki: "Greensboro sit-ins",
      summary:
        "Four Black college students sat at a whites-only lunch counter in Greensboro, North Carolina, and refused to leave. Sit-ins quickly spread across the South, and with help from organizer Ella Baker, students formed the Student Nonviolent Coordinating Committee (SNCC).",
      significance:
        "Brought young people to the front of the movement and showed the power of direct action. SNCC went on to lead voter registration drives in the Deep South.",
    },
    {
      year: "1961",
      title: "Freedom Rides",
      era: "civilrights",
      themes: ["SOC"],
      wiki: "Freedom Riders",
      summary:
        "Integrated groups organized by the Congress of Racial Equality (CORE) rode interstate buses into the South to test court rulings against segregated bus terminals. Mobs attacked them and firebombed a bus in Alabama.",
      significance:
        "The violence drew national attention and pushed the Kennedy administration to enforce desegregation of interstate travel.",
    },
    {
      year: "1963",
      title: "Birmingham Campaign & March on Washington",
      era: "civilrights",
      themes: ["SOC", "NAT"],
      key: true,
      wiki: "March on Washington for Jobs and Freedom",
      summary:
        "In Birmingham, Alabama, police under Bull Connor used fire hoses and dogs on protesters, including children; King wrote his 'Letter from Birmingham Jail' defending nonviolent civil disobedience. Months later, about a quarter million people joined the March on Washington for Jobs and Freedom, where King gave his 'I Have a Dream' speech.",
      significance:
        "Televised images from Birmingham built national support for civil rights, and Kennedy proposed a major civil rights bill. The March showed the movement's broad coalition and its appeal to American ideals of equality.",
    },
    {
      year: "1964",
      title: "Civil Rights Act of 1964",
      era: "civilrights",
      themes: ["SOC", "PCE"],
      key: true,
      wiki: "Civil Rights Act of 1964",
      imageWiki: "Lyndon B. Johnson",
      summary:
        "Pushed through Congress by President Johnson after Kennedy's assassination, and after overcoming a long Southern filibuster, the law banned segregation in public accommodations and outlawed employment discrimination based on race, color, religion, sex, or national origin. It created the Equal Employment Opportunity Commission (EEOC).",
      significance:
        "The most sweeping civil rights law since Reconstruction, legally ending Jim Crow segregation. Its ban on sex discrimination also became a tool for the women's movement. It accelerated white Southern voters' shift away from the Democratic Party.",
    },
    {
      year: "1964",
      title: "Freedom Summer & the 24th Amendment",
      era: "civilrights",
      themes: ["SOC", "PCE"],
      wiki: "Freedom Summer",
      summary:
        "Civil rights groups brought hundreds of volunteers, many of them white Northern college students, to register Black voters in Mississippi; three civil rights workers were murdered. The Mississippi Freedom Democratic Party challenged the all-white state delegation at the Democratic convention. The same year, the 24th Amendment banned poll taxes in federal elections.",
      significance:
        "Exposed the violence used to keep Black Southerners from voting and built pressure for a voting rights law. Frustration with the national Democratic Party's response pushed some activists toward more radical approaches.",
    },
    {
      year: "1965",
      title: "Selma Marches & the Voting Rights Act",
      era: "civilrights",
      themes: ["SOC", "PCE"],
      key: true,
      wiki: "Selma to Montgomery marches",
      summary:
        "State troopers violently attacked peaceful marchers on the Edmund Pettus Bridge in Selma, Alabama ('Bloody Sunday'). Johnson then pushed the Voting Rights Act through Congress, which banned literacy tests and allowed federal officials to oversee voter registration in places with a history of discrimination.",
      significance:
        "Black voter registration in the South rose dramatically, transforming Southern politics. Fulfilled the promise of the 15th Amendment nearly a century after it was ratified.",
    },
    {
      year: "1965–1968",
      title: "Black Power & Urban Unrest",
      era: "civilrights",
      themes: ["SOC", "NAT"],
      key: true,
      wiki: "Black Power movement",
      summary:
        "Some activists, frustrated by the slow pace of change and the poverty of Northern cities, embraced Black Power, stressing racial pride, self-defense, and independent Black institutions. Malcolm X (killed in 1965), Stokely Carmichael of SNCC, and the Black Panther Party were leading voices. Riots broke out in Watts (Los Angeles, 1965), Detroit, Newark, and other cities, and the Kerner Commission (1968) blamed white racism and warned of 'two societies, one black, one white.'",
      significance:
        "Shows divisions within the civil rights movement over nonviolence and integration, and that discrimination was a national problem, not just a Southern one. The unrest also fed a white backlash and demands for 'law and order.'",
    },
    {
      year: "1968",
      title: "Assassination of Martin Luther King Jr. & the Fair Housing Act",
      era: "civilrights",
      themes: ["SOC", "PCE"],
      wiki: "Assassination of Martin Luther King Jr.",
      imageWiki: "Martin Luther King Jr.",
      summary:
        "King was assassinated in Memphis, where he had gone to support striking sanitation workers, and riots broke out in many cities. Days later Congress passed the Civil Rights Act of 1968, which banned discrimination in the sale and rental of housing.",
      significance:
        "King's death marked the end of an era for the movement. By the late 1960s King had broadened his focus to poverty and the Vietnam War, linking civil rights to economic justice.",
    },
    {
      year: "1960–1963",
      title: "Kennedy and the New Frontier",
      era: "sixties",
      themes: ["PCE", "WOR"],
      wiki: "New Frontier",
      summary:
        "John F. Kennedy narrowly defeated Richard Nixon in 1960, helped by the first televised presidential debates. He promised a 'New Frontier,' created the Peace Corps, set the goal of reaching the moon, and launched the failed Bay of Pigs invasion (1961) of Cuba by CIA-trained exiles. Kennedy was assassinated in Dallas in November 1963.",
      significance:
        "Kennedy's 'flexible response' expanded conventional and special forces and increased U.S. advisers in Vietnam. Much of his stalled domestic agenda was passed by Lyndon Johnson after his death.",
    },
    {
      year: "1962",
      title: "Cuban Missile Crisis",
      era: "sixties",
      themes: ["WOR"],
      key: true,
      wiki: "Cuban Missile Crisis",
      summary:
        "U.S. spy planes discovered Soviet nuclear missiles being installed in Cuba. Kennedy announced a naval 'quarantine' of the island, and after tense days, Soviet leader Nikita Khrushchev agreed to remove the missiles in exchange for a U.S. pledge not to invade Cuba (and a secret deal to remove U.S. missiles from Turkey).",
      significance:
        "The closest the world came to nuclear war during the Cold War. Afterward, the two sides set up a hotline and signed the Limited Test Ban Treaty (1963), an early step toward easing tensions.",
    },
    {
      year: "1960–1964",
      title: "Goldwater & the Rise of the New Right",
      era: "sixties",
      themes: ["PCE", "NAT"],
      wiki: "Barry Goldwater 1964 presidential campaign",
      imageWiki: "Barry Goldwater",
      summary:
        "Young conservatives founded Young Americans for Freedom in 1960, calling for limited government, free markets, and strong anti-communism. Senator Barry Goldwater won the 1964 Republican nomination on these ideas but lost to Johnson in a landslide, though he carried several Deep South states.",
      significance:
        "Despite the loss, the campaign built a grassroots conservative movement and launched Ronald Reagan's political career. It foreshadowed the conservative resurgence of the 1980s and the South's shift to the Republican Party.",
    },
    {
      year: "1964–1966",
      title: "Johnson's Great Society",
      era: "sixties",
      themes: ["PCE", "SOC"],
      key: true,
      wiki: "Great Society",
      summary:
        "After winning a landslide in 1964, Johnson passed a flood of liberal legislation. His War on Poverty created programs such as Head Start and the Job Corps. Congress also created Medicare (health insurance for the elderly) and Medicaid (for the poor), passed federal aid to education, and created the Department of Housing and Urban Development.",
      significance:
        "The high point of postwar liberalism and the largest expansion of the federal government's social role since the New Deal. Poverty rates fell, but conservatives criticized the cost and growth of government, and spending on Vietnam drained resources from the programs.",
    },
    {
      year: "1965",
      title: "Immigration and Nationality Act (Hart-Celler)",
      era: "sixties",
      themes: ["MIG", "NAT"],
      key: true,
      wiki: "Immigration and Nationality Act of 1965",
      imageWiki: "Lyndon B. Johnson",
      summary:
        "This law ended the national-origins quota system set up in the 1920s, which had favored immigrants from Northern and Western Europe. It emphasized family reunification and skilled workers.",
      significance:
        "Led to a large increase in immigration from Asia and Latin America, transforming the nation's demographics in the decades that followed (a key link to Period 9).",
    },
    {
      year: "1961–1969",
      title: "The Warren Court",
      era: "sixties",
      themes: ["PCE", "SOC"],
      key: true,
      wiki: "Warren Court",
      summary:
        "Under Chief Justice Earl Warren, the Supreme Court greatly expanded individual rights. Key rulings included Mapp v. Ohio (1961, illegally obtained evidence), Engel v. Vitale (1962, no official prayer in public schools), Gideon v. Wainwright (1963, right to a lawyer), Griswold v. Connecticut (1965, a right to privacy), and Miranda v. Arizona (1966, suspects must be told their rights).",
      significance:
        "Expanded civil liberties and the rights of the accused, often by applying the Bill of Rights to the states. Conservatives criticized the Court as 'activist,' and rulings on school prayer helped mobilize religious conservatives.",
    },
    {
      year: "1964–1967",
      title: "Gulf of Tonkin Resolution & Escalation in Vietnam",
      era: "sixties",
      themes: ["WOR", "PCE"],
      key: true,
      wiki: "Gulf of Tonkin incident",
      summary:
        "After reports of North Vietnamese attacks on U.S. ships, Congress passed the Gulf of Tonkin Resolution, giving Johnson broad power to use military force in Vietnam without a declaration of war. Johnson began a sustained bombing campaign of North Vietnam and sent ground troops, eventually more than half a million.",
      significance:
        "Shifted war-making power toward the president. Escalation turned Vietnam into a major American war and opened a 'credibility gap' between official claims of progress and the reality on the ground.",
    },
    {
      year: "1962–1970",
      title: "The New Left, Antiwar Movement & Counterculture",
      era: "sixties",
      themes: ["SOC", "ARC", "PCE"],
      wiki: "Opposition to United States involvement in the Vietnam War",
      summary:
        "Students for a Democratic Society (SDS) issued the Port Huron Statement (1962) calling for participatory democracy. Opposition to the war and the draft grew through teach-ins, marches, and draft-card burnings. A counterculture of 'hippies' rejected mainstream values through music, drugs, communal living, and changing sexual attitudes. In 1970, National Guardsmen killed four students at Kent State during protests against the expansion of the war into Cambodia.",
      significance:
        "Young people challenged authority and Cold War liberalism from the left. The protests divided the nation and provoked a backlash among more traditional Americans, which conservatives later drew on.",
    },
    {
      year: "1968",
      title: "Tet Offensive & a Year of Turmoil",
      era: "sixties",
      themes: ["WOR", "PCE"],
      key: true,
      wiki: "Tet Offensive",
      summary:
        "North Vietnamese and Viet Cong forces launched surprise attacks across South Vietnam. Although they were pushed back militarily, the offensive shocked Americans who had been told the war was being won. Johnson soon announced he would not seek reelection; Robert Kennedy was assassinated; and police clashed with antiwar protesters at the Democratic National Convention in Chicago.",
      significance:
        "A turning point in public opinion against the war. The chaos of 1968 fractured the Democratic Party and the liberal coalition.",
    },
    {
      year: "1968",
      title: "Election of 1968 & the 'Silent Majority'",
      era: "seventies",
      themes: ["PCE"],
      wiki: "1968 United States presidential election",
      imageWiki: "Richard Nixon",
      summary:
        "Republican Richard Nixon defeated Democrat Hubert Humphrey and third-party segregationist George Wallace. Nixon promised 'law and order' and appealed to the 'silent majority' of Americans who were not protesting, and pursued a 'Southern strategy' to win white Southern voters.",
      significance:
        "Marked the breakup of the New Deal coalition and the start of a conservative shift. Yet Nixon kept many liberal programs and even expanded federal regulation, such as creating the EPA.",
    },
    {
      year: "1969–1975",
      title: "Vietnamization & the End of the Vietnam War",
      era: "seventies",
      themes: ["WOR", "PCE"],
      key: true,
      wiki: "Vietnamization",
      summary:
        "Nixon gradually withdrew U.S. troops while shifting the fighting to South Vietnamese forces, but he also expanded the war into Cambodia and Laos. The Pentagon Papers (1971) revealed that past administrations had misled the public about the war, and the 26th Amendment (1971) lowered the voting age to 18. The Paris Peace Accords (1973) ended U.S. involvement, and South Vietnam fell to the North in 1975.",
      significance:
        "Congress passed the War Powers Resolution (1973) over Nixon's veto to limit a president's ability to send troops without congressional approval. The war deepened public distrust of government and made Americans wary of foreign interventions for years.",
    },
    {
      year: "1962–1973",
      title: "The Environmental Movement",
      era: "seventies",
      themes: ["GEO", "PCE"],
      key: true,
      wiki: "Silent Spring",
      imageWiki: "Rachel Carson",
      summary:
        "Rachel Carson's Silent Spring (1962) warned of the dangers of pesticides like DDT. Growing concern led to the first Earth Day (1970), the creation of the Environmental Protection Agency (1970), and laws such as the Clean Air Act (1970), Clean Water Act (1972), and Endangered Species Act (1973).",
      significance:
        "Showed how postwar industrial growth had environmental costs and greatly expanded federal regulation, with bipartisan support at the time. Later conservatives criticized such regulations as burdens on business.",
    },
    {
      year: "1963–1982",
      title: "Second-Wave Feminism & the ERA",
      era: "seventies",
      themes: ["SOC", "PCE"],
      key: true,
      wiki: "Second-wave feminism",
      imageWiki: "Betty Friedan",
      summary:
        "Betty Friedan's The Feminine Mystique (1963) described the frustration of many suburban housewives. Activists founded the National Organization for Women (NOW, 1966) to fight for equal pay and opportunity. Title IX (1972) banned sex discrimination in federally funded education, including school sports. Congress passed the Equal Rights Amendment in 1972, but it fell short of ratification after opposition led by conservative activist Phyllis Schlafly.",
      significance:
        "Women's roles in work, education, and family changed dramatically. The ERA's defeat shows the growing power of conservative grassroots activism and the 'culture war' over gender roles.",
    },
    {
      year: "1973",
      title: "Roe v. Wade",
      era: "seventies",
      themes: ["SOC", "PCE"],
      wiki: "Roe v. Wade",
      summary:
        "The Supreme Court ruled that the constitutional right to privacy (building on Griswold v. Connecticut) protected a woman's decision to have an abortion, especially in early pregnancy.",
      significance:
        "Legalized abortion nationwide and became one of the most divisive issues in American politics. Opposition to the ruling helped mobilize religious conservatives into the New Right. (The Court overturned Roe in 2022.)",
    },
    {
      year: "1965–1970",
      title: "César Chávez, the UFW & the Chicano Movement",
      era: "seventies",
      themes: ["SOC", "WXT", "MIG"],
      wiki: "Delano grape strike",
      summary:
        "César Chávez and Dolores Huerta organized mostly Mexican American and Filipino American farmworkers into what became the United Farm Workers. A long strike and a national consumer boycott of grapes won union contracts. Young Mexican Americans in the broader Chicano movement pushed for bilingual education, political power, and ethnic pride.",
      significance:
        "Applied the civil rights movement's nonviolent tactics to labor and Latino rights, and shows how movements of the era inspired one another.",
    },
    {
      year: "1968–1975",
      title: "American Indian Movement",
      era: "seventies",
      themes: ["SOC", "PCE"],
      wiki: "American Indian Movement",
      imageWiki: "Wounded Knee incident",
      summary:
        "Native activists founded the American Indian Movement (AIM) in 1968. Activists occupied Alcatraz Island (1969–1971) and the town of Wounded Knee, South Dakota (1973), protesting broken treaties and poverty on reservations.",
      significance:
        "Helped end the federal 'termination' policy of the 1950s, which had tried to dissolve tribes and relocate Native people to cities. Led to laws such as the Indian Self-Determination Act (1975), which gave tribes more control over their own affairs.",
    },
    {
      year: "1969",
      title: "Stonewall Riots & Gay Liberation",
      era: "seventies",
      themes: ["SOC"],
      wiki: "Stonewall riots",
      imageWiki: "Stonewall Inn",
      summary:
        "When police raided the Stonewall Inn, a gay bar in New York City, patrons and neighborhood residents fought back in several days of protests.",
      significance:
        "Often seen as the start of the modern gay rights movement, which, like other movements of the era, demanded equal treatment and an end to discrimination and police harassment.",
    },
    {
      year: "1972",
      title: "Nixon's Détente: China & SALT I",
      era: "seventies",
      themes: ["WOR"],
      key: true,
      wiki: "Richard Nixon's 1972 visit to China",
      summary:
        "Working with adviser Henry Kissinger, Nixon visited communist China, opening relations with a country the U.S. had refused to recognize. Months later in Moscow, he signed the SALT I agreement and the Anti-Ballistic Missile Treaty with the Soviet Union to limit nuclear weapons.",
      significance:
        "Détente, a relaxation of Cold War tensions, took advantage of the split between China and the Soviet Union. It showed a pragmatic foreign policy ('realpolitik') from a president known as a strong anti-communist.",
    },
    {
      year: "1972–1974",
      title: "Watergate Scandal",
      era: "seventies",
      themes: ["PCE"],
      key: true,
      wiki: "Watergate scandal",
      summary:
        "Men connected to Nixon's reelection campaign were caught breaking into Democratic headquarters at the Watergate complex. Nixon tried to cover up the White House's role, but investigations revealed secret tape recordings, and in United States v. Nixon (1974) the Supreme Court unanimously ordered him to release them. Facing likely impeachment, Nixon resigned in 1974, and President Gerald Ford later pardoned him.",
      significance:
        "The first presidential resignation. Combined with Vietnam, it deepened public cynicism about government, and Congress passed reforms to limit executive power and regulate campaign finance. It also showed that checks and balances could work.",
    },
    {
      year: "1973–1979",
      title: "Energy Crisis & Stagflation",
      era: "seventies",
      themes: ["WXT", "WOR"],
      key: true,
      wiki: "1973 oil crisis",
      summary:
        "Arab members of OPEC cut off oil shipments to the U.S. in 1973 to protest its support for Israel, causing gas shortages and soaring prices. A second oil shock followed the 1979 Iranian Revolution. The economy suffered from 'stagflation,' a mix of high inflation and high unemployment, as manufacturing jobs declined. President Carter's 1979 'crisis of confidence' speech came to be known as the 'malaise' speech.",
      significance:
        "Ended the postwar boom and exposed U.S. dependence on foreign oil. Economic frustration undermined faith in liberal economic policy and helped Ronald Reagan win in 1980.",
    },
    {
      year: "1978–1980",
      title: "Carter's Foreign Policy: Camp David & the Iran Hostage Crisis",
      era: "seventies",
      themes: ["WOR", "PCE"],
      wiki: "Iran hostage crisis",
      summary:
        "Carter made human rights central to his foreign policy and brokered the Camp David Accords (1978), a peace agreement between Egypt and Israel. In 1979, Iranian revolutionaries seized the U.S. embassy in Tehran and held 52 Americans hostage for 444 days, and the Soviet Union invaded Afghanistan, ending détente.",
      significance:
        "Camp David was a major diplomatic success, but the hostage crisis and a failed rescue mission made Carter look weak and contributed to his defeat by Reagan in 1980. The hostages were released the day Reagan took office.",
    },
  ],
};
