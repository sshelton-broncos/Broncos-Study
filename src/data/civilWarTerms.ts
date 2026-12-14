import { CivilWarTerm, ModuleId } from '../types/study';

export const MODULES: { id: ModuleId; label: string; shortLabel: string; pages: string }[] = [
  { id: '5.8', label: 'Module 5.8 · Early War & Home Front', shortLabel: '5.8 Early War', pages: '1861–1864' },
  { id: '5.9', label: 'Module 5.9 · Turning Points & Emancipation', shortLabel: '5.9 Turning Points', pages: 'p. 450–462' },
  { id: '5.10', label: 'Module 5.10 · Reconstruction Politics', shortLabel: '5.10 Reconstruction', pages: 'p. 463–480' },
  { id: '5.11', label: 'Module 5.11 · Retreat from Reconstruction', shortLabel: '5.11 End of Era', pages: 'p. 481–492' },
];

export const CIVIL_WAR_TERMS: CivilWarTerm[] = [
  // Module 5.8
  {
    id: 'first-bull-run',
    term: 'First Battle of Bull Run (First Manassas)',
    definition:
      'A July 21, 1861 engagement in northern Virginia where 22,000 Confederate troops repelled a Union attack of 30,000 soldiers, forcing a retreat and demonstrating that the war would be long and difficult.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'battle',
  },
  {
    id: 'contraband',
    term: 'Contraband',
    definition:
      'A wartime policy initiated by Union General Benjamin Butler that categorized fleeing enslaved individuals who reached Union military lines as property forfeited by rebellion, preventing their return to enslavers.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'policy',
  },
  {
    id: 'confiscation-acts',
    term: 'Confiscation Acts',
    definition:
      'Legislation passed by Congress in August 1861 and July 1862 that voided claims to enslaved people forced to work for the Confederate military and freed enslaved individuals owned by anyone supporting the Confederacy.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'legislation',
  },
  {
    id: 'battle-of-shiloh',
    term: 'Battle of Shiloh',
    definition:
      'An April 1862 battle in Tennessee that provided Union forces entry into the Mississippi valley and resulted in more than 23,000 casualties, shocking both sides with its unprecedented destruction.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'battle',
  },
  {
    id: 'second-bull-run',
    term: 'Second Battle of Bull Run (Second Manassas)',
    definition:
      'An August 1862 battle in Virginia where Confederate generals Robert E. Lee, Stonewall Jackson, and James Longstreet combined forces to defeat Union troops.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'battle',
  },
  {
    id: 'battle-of-antietam',
    term: 'Battle of Antietam',
    definition:
      'A September 17, 1862 battle near Sharpsburg, Maryland, that stands as the bloodiest single day of combat in U.S. history with over 22,000 combined casualties, giving Lincoln the military victory needed to announce the preliminary Emancipation Proclamation.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'battle',
  },
  {
    id: 'emancipation-proclamation',
    term: 'Emancipation Proclamation',
    definition:
      'An executive order signed by President Abraham Lincoln on January 1, 1863, declaring enslaved people in states still in rebellion to be "forever free" and authorizing their enlistment in the Union military.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'policy',
  },
  {
    id: 'womens-national-loyal-league',
    term: "Women's National Loyal League",
    definition:
      'An organization founded by Elizabeth Cady Stanton, Susan B. Anthony, and Lucy Stone that gathered 260,000 signatures on a petition demanding a constitutional act to emancipate all persons of African descent nationwide.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'organization',
  },
  {
    id: 'enrollment-act',
    term: 'Enrollment Act',
    definition:
      'A March 1863 federal conscription law that instituted a military draft for the Union while permitting wealthy individuals to pay a $300 fee or hire a substitute to avoid service.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'legislation',
  },
  {
    id: 'martial-law',
    term: 'Martial Law',
    definition:
      'The temporary substitution of military rule over civilian authority, declared by the federal government in 1864 in Cold Spring, New York, to arrest striking workers at an arms factory.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'policy',
  },
  {
    id: 'copperheads',
    term: 'Copperheads',
    definition:
      'Northern Democrats who opposed the Civil War, presented themselves as the "peace party," and rallied under the leadership of Ohio politician Clement L. Vallandigham.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'organization',
  },
  {
    id: 'susan-b-anthony',
    term: 'Susan B. Anthony',
    definition:
      "A prominent women's rights leader and abolitionist who co-founded the Women's National Loyal League during the war and later established the National Woman Suffrage Association.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'clara-barton',
    term: 'Clara Barton',
    definition:
      'A Union nurse who cared for thousands of wounded soldiers on battlefields and subsequently established the American Red Cross.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'ulysses-s-grant',
    term: 'Ulysses S. Grant',
    definition:
      "The commanding Union general who secured key victories in the West, took command of all U.S. forces in 1864, executed a strategy of hard war, and accepted Lee's surrender at Appomattox.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'stonewall-jackson',
    term: 'Stonewall Jackson',
    definition:
      "A Confederate general and West Point graduate who earned early military victories in Virginia's Shenandoah Valley before joining Lee to defeat Union forces at the Second Battle of Bull Run.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'george-b-mcclellan',
    term: 'George B. McClellan',
    definition:
      'A Union general who commanded the Army of the Potomac early in the war and ran as the Democratic candidate against Abraham Lincoln in the presidential election of 1864.',
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'elizabeth-cady-stanton',
    term: 'Elizabeth Cady Stanton',
    definition:
      "An abolitionist and suffragist who helped organize the Women's National Loyal League and later founded the National Woman Suffrage Association to oppose the Fifteenth Amendment's exclusion of women.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },
  {
    id: 'lucy-stone',
    term: 'Lucy Stone',
    definition:
      "A women's rights activist and abolitionist who co-founded the Women's National Loyal League to petition Congress for universal emancipation.",
    module: '5.8',
    moduleTitle: 'Module 5.8 · Early War & Home Front',
    category: 'person',
  },

  // Module 5.9
  {
    id: 'battle-of-gettysburg',
    term: 'Battle of Gettysburg',
    definition:
      "A critical three-day battle in July 1863 in Pennsylvania where Union forces under General Meade defeated Lee's army, forcing a Confederate retreat and ending southern invasion plans.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'battle',
  },
  {
    id: 'siege-of-vicksburg',
    term: 'Siege of Vicksburg',
    definition:
      'A military campaign led by General Grant ending on July 4, 1863, which gave the Union complete control of the Mississippi River and split the Confederacy in two.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'battle',
  },
  {
    id: 'gettysburg-address',
    term: 'Gettysburg Address',
    definition:
      'A short speech delivered by Abraham Lincoln in November 1863 dedicating a national cemetery in Pennsylvania, framing the Civil War as a dedication to founding democratic ideals and a "new birth of freedom."',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'event',
  },
  {
    id: 'hard-war',
    term: 'Hard War',
    definition:
      'A Union military strategy implemented in 1864 targeting not only enemy troops but also destroying civilian property, crops, livestock, and infrastructure to break southern resistance.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'policy',
  },
  {
    id: 'shermans-march-to-the-sea',
    term: "Sherman's March to the Sea",
    definition:
      'A destructive 300-mile military campaign led by General William Tecumseh Sherman from Atlanta to Savannah in late 1864 that employed hard-war tactics across Georgia.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'battle',
  },
  {
    id: 'field-order-number-15',
    term: 'Field Order Number 15',
    definition:
      'A temporary order issued by General Sherman in January 1865 allocating over 402,000 acres of captured southern coastal land into small plots for former enslaved families.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'policy',
  },
  {
    id: 'sand-creek-massacre',
    term: 'Sand Creek Massacre',
    definition:
      'An 1864 attack in Colorado in which the Third Colorado Cavalry slaughtered at least 150 Cheyenne and Arapaho Indians, mostly women and children, despite a white flag of truce.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'event',
  },
  {
    id: 'thirteenth-amendment',
    term: 'Thirteenth Amendment',
    definition:
      'A constitutional amendment passed by Congress in January 1865 that officially abolished slavery and involuntary servitude across the United States, except as punishment for a crime.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'legislation',
  },
  {
    id: 'john-wilkes-booth',
    term: 'John Wilkes Booth',
    definition:
      "A Confederate sympathizer and actor who assassinated President Abraham Lincoln at Ford's Theatre on April 14, 1865.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },
  {
    id: 'george-a-meade',
    term: 'George A. Meade',
    definition:
      'The Union general who assumed command of the Army of the Potomac shortly before leading U.S. forces to victory at the Battle of Gettysburg.',
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },
  {
    id: 'philip-sheridan',
    term: 'Philip Sheridan',
    definition:
      "A Union general who executed hard-war tactics by devastating the agricultural resources of Virginia's Shenandoah Valley in 1864.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },
  {
    id: 'william-tecumseh-sherman',
    term: 'William Tecumseh Sherman',
    definition:
      "The Union general whose capture of Atlanta helped secure Lincoln's 1864 reelection and who conducted the destructive March to the Sea across Georgia and the Carolinas.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },
  {
    id: 'edwin-stanton',
    term: 'Edwin Stanton',
    definition:
      "Lincoln's Secretary of War who investigated military actions toward freedpeople in Georgia and whose attempted removal by Andrew Johnson led to Johnson's impeachment.",
    module: '5.9',
    moduleTitle: 'Module 5.9 · Turning Points & Emancipation',
    category: 'person',
  },

  // Module 5.10
  {
    id: 'reconstruction',
    term: 'Reconstruction',
    definition:
      'The postwar process of integrating former Confederate states back into the Union and establishing political, social, and economic rights of newly freed Black Americans.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'policy',
  },
  {
    id: 'freedmens-bureau',
    term: "Freedmen's Bureau",
    definition:
      'A federal agency created in March 1865 to provide social, legal, and educational assistance to formerly enslaved people and southern refugees.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'organization',
  },
  {
    id: 'wade-davis-bill',
    term: 'Wade-Davis Bill',
    definition:
      "An 1864 congressional plan for Reconstruction requiring 50 percent of a southern state's voters to take an allegiance oath prior to readmission, which Lincoln defeated with a pocket veto.",
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'proclamation-of-amnesty-and-reconstruction',
    term: 'Proclamation of Amnesty and Reconstruction',
    definition:
      "Lincoln's 1863 plan offering full pardons and state readmission once 10 percent of a state's 1860 voters took an oath of loyalty and accepted emancipation.",
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'policy',
  },
  {
    id: 'radical-republican',
    term: 'Radical Republican',
    definition:
      'A Republican faction led by Thaddeus Stevens and Charles Sumner that pushed for full civil rights, voting rights for Black men, and harsh terms for former Confederate states.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'organization',
  },
  {
    id: 'black-codes',
    term: 'Black Codes',
    definition:
      'Restrictive state laws passed in the South during immediate postwar Reconstruction designed to control Black labor and maintain white racial supremacy.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'fourteenth-amendment',
    term: 'Fourteenth Amendment',
    definition:
      'An 1868 amendment guaranteeing citizenship to all persons born or naturalized in the U.S. and granting equal protection and due process of law to all individuals.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'military-reconstruction-acts',
    term: 'Military Reconstruction Acts',
    definition:
      'Legislation passed in 1867 dividing ten former Confederate states into five military districts governed by Union generals until new state constitutions guaranteed Black voting rights and ratified the Fourteenth Amendment.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'tenure-of-office-act',
    term: 'Tenure of Office Act',
    definition:
      'An 1867 federal statute requiring Senate approval before a president could fire Senate-confirmed executive officials, enacted to protect Secretary of War Edwin Stanton.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'fifteenth-amendment',
    term: 'Fifteenth Amendment',
    definition:
      'A constitutional amendment ratified in 1870 that banned state and federal governments from denying voting rights based on race, color, or previous condition of servitude.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'legislation',
  },
  {
    id: 'american-equal-rights-association',
    term: 'American Equal Rights Association',
    definition:
      'An organization created after the Civil War to promote civil rights for Black Americans and women, which fractured over support for the Fifteenth Amendment.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'organization',
  },
  {
    id: 'national-woman-suffrage-association',
    term: 'National Woman Suffrage Association',
    definition:
      'A women-only suffrage group founded by Stanton and Anthony in 1869 that opposed the Fifteenth Amendment because it failed to enfranchise women.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'organization',
  },
  {
    id: 'andrew-johnson',
    term: 'Andrew Johnson',
    definition:
      'The 17th U.S. President who clashed with Radical Republicans over his lenient Reconstruction plans and vetoes of civil rights bills, resulting in his 1868 impeachment.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'person',
  },
  {
    id: 'horatio-seymour',
    term: 'Horatio Seymour',
    definition:
      'The Democratic governor of New York who ran against Ulysses S. Grant in the presidential election of 1868.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'person',
  },
  {
    id: 'thaddeus-stevens',
    term: 'Thaddeus Stevens',
    definition:
      'A Radical Republican congressman from Pennsylvania who advocated for Black male suffrage and the redistribution of southern land to freedpeople.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'person',
  },
  {
    id: 'sojourner-truth',
    term: 'Sojourner Truth',
    definition:
      'An abolitionist and suffragist who spoke out at the 1867 American Equal Rights Association meeting regarding the distinct challenges facing Black women.',
    module: '5.10',
    moduleTitle: 'Module 5.10 · Reconstruction Politics',
    category: 'person',
  },

  // Module 5.11
  {
    id: 'scalawag',
    term: 'Scalawag',
    definition:
      'A derogatory term used by southern Democrats to label native white Southerners who joined the Republican Party and supported biracial Reconstruction governments.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'policy',
  },
  {
    id: 'carpetbagger',
    term: 'Carpetbagger',
    definition:
      'A derogatory term used by southern Democrats for Northerners who relocated to the South during Reconstruction to pursue political or economic goals.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'policy',
  },
  {
    id: 'sharecropping',
    term: 'Sharecropping',
    definition:
      'A labor system where agricultural tenants farmed plots of land provided by landowners in exchange for a portion of the crop, frequently resulting in long-term debt through crop liens.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'policy',
  },
  {
    id: 'exodusters',
    term: 'Exodusters',
    definition:
      'A group of approximately 25,000 Black Southerners who migrated to Kansas in 1879 to purchase land and escape racial violence.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'event',
  },
  {
    id: 'redeemers',
    term: 'Redeemers',
    definition:
      'White conservative southern Democrats who used political coercion, intimidation, and violence to overthrow the Republican state governments and regain control of the South.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'organization',
  },
  {
    id: 'ku-klux-klan',
    term: 'Knights of the Ku Klux Klan (KKK)',
    definition:
      'A white supremacist paramilitary organization formed in Tennessee in 1865 that used violent terror and murder to undermine Republican voters and restore white supremacy.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'organization',
  },
  {
    id: 'force-acts',
    term: 'Force Acts',
    definition:
      'Federal statutes enacted in 1870 and 1871 authorizing federal military force and legal intervention to protect voting rights and suppress Klan violence.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'legislation',
  },
  {
    id: 'panic-of-1873',
    term: 'Panic of 1873',
    definition:
      'A major economic collapse caused by the failure of the Northern Pacific Railroad, which triggered a prolonged depression and diverted northern focus away from Reconstruction.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'event',
  },
  {
    id: 'slaughterhouse-cases',
    term: 'Slaughterhouse Cases',
    definition:
      'An 1873 Supreme Court decision that narrowly defined the privileges and immunities of U.S. citizenship under the Fourteenth Amendment, restricting federal protection of civil rights.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'legislation',
  },
  {
    id: 'us-vs-cruikshank',
    term: 'United States vs. Cruikshank',
    definition:
      'An 1876 Supreme Court ruling stating that the Fourteenth Amendment applied only to state actions, preventing federal prosecution of private individuals like Klansmen.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'legislation',
  },
  {
    id: 'civil-rights-act-of-1875',
    term: 'Civil Rights Act of 1875',
    definition:
      'Federal legislation mandating equal treatment for all races in public accommodations, which was struck down by the Supreme Court in 1883.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'legislation',
  },
  {
    id: 'great-railway-strike',
    term: 'Great Railway Strike',
    definition:
      'A major 1877 labor strike involving over 500,000 workers, causing northern industrialists to demand the redeployment of federal troops from the South to suppress labor unrest.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'event',
  },
  {
    id: 'compromise-of-1877',
    term: 'Compromise of 1877',
    definition:
      'An informal deal resolving the 1876 presidential election by awarding Rutherford B. Hayes the presidency in exchange for withdrawing federal military troops from the South, effectively ending Reconstruction.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'policy',
  },
  {
    id: 'nathan-bedford-forrest',
    term: 'Nathan Bedford Forrest',
    definition:
      'A former Confederate general who became the initial "Grand Wizard" of the Ku Klux Klan in 1868.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'person',
  },
  {
    id: 'rutherford-b-hayes',
    term: 'Rutherford B. Hayes',
    definition:
      'The Republican presidential candidate in 1876 who assumed the presidency after agreeing to the Compromise of 1877 and pulling federal troops out of the South.',
    module: '5.11',
    moduleTitle: 'Module 5.11 · Retreat from Reconstruction',
    category: 'person',
  },
];
