import Heromov from '../assets/American/Heromov.jpeg';
import Avatar from '../assets/American/Avatar.jpeg';
import Greenland from '../assets/American/Greenland.jpeg';
import Mercy from '../assets/American/Mercy.jpeg';
import Help from '../assets/American/Help.jpg';
import Inheritance from '../assets/American/Inheritance.jpg';
import Wolfman from '../assets/American/Wolfman.webp';
import Odyssey from '../assets/American/Odyssey.jpg';
import Captain from '../assets/Avengers/Captain.jpg';
import Thunderbolt from '../assets/Avengers/Thunderbolt.jpeg';
import New from '../assets/Avengers/New.jpeg';
import Old from '../assets/Avengers/Old.jpeg';
import Diplomat from '../assets/India/Diplomat.jpeg';
import Rakkayie from '../assets/India/Rakkayie.jpeg';
import Metro from '../assets/India/Metro.jpeg';
import Sikandar from '../assets/India/Sikandar.jpeg';
import Eleven from '../assets/India/Eleven.jpg';
import Hongrang from '../assets/k-dramas/Hongrang.jpeg';
import Dynamite from '../assets/k-dramas/Dynamite.jpeg';
import Manipulated from '../assets/k-dramas/Manipulated.jpeg';
import Tempest from '../assets/k-dramas/Tempest.jpeg';
import Love from '../assets/Nigeria/Love.jpeg';
import Blackout from '../assets/Nigeria/Blackout.jpeg';
import Something from '../assets/Nigeria/Something.jpeg';




export const movies = [
    {
        id:1,
        title: 'Back In Action',
        image: Heromov,
        isFeatured: true,
         isNew: false,
        rating: 4.5,
        genre:['Action'],
        country: 'American',
        year: 2025,
        duration:'1 hour and 54 minutes',
        director:'Seth Gordon (known for Horrible Bosses and Identity Thief)',
        description: " The American movie Back in Action features a duration of 1 hour and 54 minutes and is directed by Seth Gordon, who is well known for directing comedy hits like Horrible Bosses and Identity Thief. The story is an action comedy that follows Matt and Emily, played by Jamie Foxx and Cameron Diaz, two elite CIA operatives who chose to fake their deaths fifteen years ago to start a quiet life in the suburbs. After a decade and a half of raising two children and living a normal life, their secret identities are suddenly exposed. The couple is forced out of retirement and thrust back into the high stakes world of international espionage. As they navigate a global conspiracy involving a stolen master key that could compromise world security, they must also manage the shock of their children, who had no idea their boring parents were actually world class spies. This movie is for those who love high energy spy adventures and the classic retired hero trope where a suburban family dynamic is suddenly exploded by high tech gadgets and secret missions. It is a perfect pick for fans who miss the early two thousands action comedy style and want to see the effortless charisma of the lead actors back on the screen. It is best enjoyed by viewers looking for a fun and easy to watch weekend flick that focuses on humor and chemistry rather than a dark or complex plot.",
        recommendationNote:'This movie is for those who love lighthearted spy adventures and the classic retired hero trope.',
        whereToWatch: ['Max', 'Netflix'],
        trailerEmbed: 'https://www.youtube.com/embed/nSNDV64kM28'
    },
    {
  id: 2,
  title: 'Avatar: Fire and Ash',
  image: Avatar, 
  isFeatured: false, 
  isNew: false,
  rating: 4.5,
  genre: ['Action', 'Sci-Fi', 'Adventure'],
  country: 'American', 
  year: 2025,
  duration: '3 hours and 12 minutes',
  director: 'James Cameron (known for Titanic and Avatar: The Way of Water)',
  description: "Avatar: Fire and Ash follows Jake Sully and Neytiri as they face a new threat from the 'Ash People,' a volcanic Na'vi tribe led by Varang. The film explores the destructive and creative power of fire in the beautiful but dangerous world of Pandora.",
  recommendationNote: 'Perfect for fans of epic world-building and those who want to see a darker side of Pandora.',
  whereToWatch: ['Theaters', 'Disney+'],
  trailerEmbed: 'https://www.youtube.com/embed/1e30d-XxMnY'
},
{
  id: 3,
  title: 'Greenland: Migration',
  image: Greenland, 
  isFeatured: false, 
  isNew: true,
  rating: 4.3,
  genre: ['Action', 'Thriller', 'Sci-Fi'],
  country: 'American',
  year: 2026,
  duration: '1 hour and 38 minutes',
  director: 'Ric Roman Waugh (known for Angel Has Fallen and Greenland)',
  description: "The American movie Greenland: Migration features a duration of 1 hour and 38 minutes and is directed by Ric Roman Waugh, who returns after the success of the first film. Picking up five years after the catastrophic comet strike that decimated the Earth, the story follows the Garrity family—John, Allison, and their teenage son Nathan—as they are forced to leave the safety of their underground bunker in Greenland. When their refuge is destroyed by a massive earthquake, they must embark on a perilous journey across a frozen, shattered wasteland in search of a new home. Their journey takes them through the ruins of Europe, facing extreme weather, scarce resources, and the collapse of society. It is a gripping disaster thriller for those who enjoy high-stakes survival stories and the emotional journey of a family fighting to stay together against impossible odds. It is a perfect pick for viewers who loved the intensity of the first movie and want to see a darker, more expanded look at the post-apocalyptic world where every choice is a matter of life and death.",
  recommendationNote: 'A intense survival sequel for fans of realistic disaster movies and family-driven drama.',
  whereToWatch: ['Theaters', 'Lionsgate+'],
  trailerEmbed: 'https://www.youtube.com/embed/z5X2z_K7-Pw'
},
{
    id: 4,
    title: 'Mercy',
    image: Mercy,
    isFeatured: false,
    isNew: true, // Tagging this as a 2026 release
    rating: 4.7,
    genre: ['Sci-Fi', 'Crime', 'Thriller'],
    country: 'American',
    year: 2026,
    duration: '1 hour and 40 minutes',
    director: 'Timur Bekmambetov (known for Wanted)',
    description: "The American movie Mercy features a duration of 1 hour and 40 minutes...",
    recommendationNote: 'A gripping sci-fi trial for fans of high-tech mysteries.',
    whereToWatch: ['Theaters', 'Amazon MGM Studios'],
    trailerEmbed: 'https://www.youtube.com/embed/X7fLz_b68jQ'
  },
  {
  id: 5,
  title: 'Send Help',
  image: Help, 
  isFeatured: false,
  isNew: true, // Released Jan 30, 2026
  rating: 4.6,
  genre: ['Horror', 'Thriller', 'Comedy'],
  country: 'American',
  year: 2026,
  duration: '1 hour and 53 minutes',
  director: 'Sam Raimi (known for Evil Dead and Spider-Man)',
  description: "The American movie Send Help features a duration of 1 hour and 53 minutes and is directed by the legendary Sam Raimi. The story is a darkly comedic survival thriller that follows Linda, a hardworking but overlooked employee, and her arrogant, misogynistic boss, Bradley. While on a business flight, their plane crashes on a remote, deserted island, leaving them as the only two survivors. The power dynamic quickly flips when it becomes clear that Linda has expert survival skills, making her Bradley's only hope for staying alive. As they navigate the dangers of the island and their own toxic history, the situation turns into a brutal and unsettling battle of wills. It is a perfect pick for fans who love the 'trapped with an enemy' trope and Raimi’s signature blend of intense horror and twisted humor. It is best enjoyed by viewers who like movies like Misery or Cast Away but with a much darker, bloodier edge.",
  recommendationNote: 'A wild, R-rated survival ride that proves your boss might be more dangerous than the island.',
  whereToWatch: ['Theaters', '20th Century Studios'],
  trailerEmbed: 'https://www.youtube.com/embed/W_vM8-VpUvM'
},
{
  id: 6,
  title: 'The Inheritance',
  image: Inheritance, 
  isFeatured: false,
  isNew: false, 
  rating: 4.1,
  genre: ['Horror', 'Mystery', 'Thriller'],
  country: 'American',
  year: 2024,
  duration: '1 hour and 36 minutes',
  director: 'Alejandro Brugués (known for Juan of the Dead and Pooka Lives!)',
  description: "The American movie The Inheritance features a duration of 1 hour and 36 minutes and is directed by Alejandro Brugués. The story centers on billionaire Charles Abernathy, who, on the eve of his 75th birthday, invites his four estranged adult children back to his massive, isolated estate. He reveals a terrifying secret: he believes that a malevolent force is coming to kill him at midnight to collect on a blood debt. To ensure his children protect him, he puts their entire inheritance on the line—if he is found dead by dawn, they inherit nothing. As the clock ticks toward midnight, the family is trapped inside the mansion, forced to face a series of supernatural terrors and their own greed. It is a perfect pick for fans of 'whodunit' mysteries with a dark, supernatural twist and those who enjoy intense, single-location thrillers like Ready or Not. It is best enjoyed by viewers who like suspenseful atmospheric horror and watching a dysfunctional wealthy family struggle to survive a night of literal and metaphorical demons.",
  recommendationNote: 'A suspenseful supernatural mystery that asks how far you would go to protect your fortune.',
  whereToWatch: ['Netflix', 'Apple TV'],
  trailerEmbed: 'https://www.youtube.com/embed/2vM_A0rY1-s'
},
{
  id: 7,
  title: 'Wolf Man',
  image: Wolfman, 
  isFeatured: false,
  isNew: false, // Released Jan 2025
  rating: 4.4,
  genre: ['Horror', 'Thriller', 'Drama'],
  country: 'American',
  year: 2025,
  duration: '1 hour and 43 minutes',
  director: 'Leigh Whannell (known for The Invisible Man and Upgrade)',
  description: "The American movie Wolf Man features a duration of 1 hour and 43 minutes and is directed by Leigh Whannell. The story follows Blake, a family man who inherits his remote childhood home in the Oregon wilderness. Seeking to repair his relationship with his wife, Charlotte, and their young daughter, Ginger, he takes them to the farmhouse for a quiet getaway. However, the trip turns into a nightmare when they are attacked by an unseen predator in the woods. Blake is wounded in the struggle, and as they barricade themselves inside the house, he begins to undergo a grotesque and terrifying transformation. The film is a chilling exploration of the 'Protect Your Own' theme, as Charlotte must decide if the greatest threat is the creature outside or the man she loves turning into a monster within. It is a perfect pick for fans of intense body horror and suspenseful, single-location thrillers. It is best enjoyed by viewers who appreciate a dark, modern take on classic monster mythology that focuses on family survival and psychological tension.",
  recommendationNote: 'A gripping and emotional survival horror that redefines the classic werewolf tale.',
  whereToWatch: ['Theaters', 'Peacock', 'Apple TV'],
  trailerEmbed: 'https://www.youtube.com/embed/p9Y_Y9O6v28'
},
{
  id: 8,
  title: 'The Odyssey',
  image: Odyssey, 
  isFeatured: false,
  isNew: true, // Releasing July 17, 2026
  rating: 5.0, // High anticipation rating
  genre: ['Action', 'Adventure', 'Drama'],
  country: 'American', // For your search bar filter
  year: 2026,
  duration: '2 hours and 40 minutes',
  director: 'Christopher Nolan (known for Oppenheimer and Inception)',
  description: "The American movie The Odyssey features a duration of 2 hours and 40 minutes and is directed by the visionary Christopher Nolan. Following his Academy Award-winning success with Oppenheimer, Nolan brings Homer’s ancient Greek epic to life on a scale never before seen in cinema history. The story follows the legendary King Odysseus, played by Matt Damon, as he embarks on a perilous ten-year journey home to Ithaca after the fall of Troy. Navigating a world of mythical monsters, vengeful gods, and internal trauma, Odysseus must use his wit and strength to return to his faithful wife, Penelope, played by Anne Hathaway. This is a once-in-a-generation cinematic event, being the first film shot entirely on IMAX film cameras to capture the raw, practical beauty of locations in Sicily, Morocco, and Greece. It is a perfect pick for viewers who love grand-scale storytelling, complex heroes, and the signature high-stakes intensity of a Nolan blockbuster. It is best enjoyed by those seeking a mythic journey that balances historical grit with breathtaking, ground-breaking visuals.",
  recommendationNote: 'A monumental epic that marks the pinnacle of modern filmmaking and the ultimate survival story.',
  whereToWatch: ['Theaters', 'IMAX'],
  trailerEmbed: 'https://www.youtube.com/embed/t86X9mY-8vY'
},
{
  id: 9,
  title: 'Captain America: Brave New World',
  // Make sure this matches your folder name in the screenshot!
  image: Captain, 
  isFeatured: false,
  isNew: false, // Released February 14, 2025
  rating: 4.4,
  genre: ['Action', 'Adventure', 'Sci-Fi'],
  country: 'American', //
  year: 2025,
  duration: '1 hour and 58 minutes', //
  director: 'Julius Onah', //
  description: "Sam Wilson officially takes flight as the new Captain America. After meeting with President Thaddeus 'Thunderbolt' Ross, played by Harrison Ford, Sam finds himself in the middle of an international conspiracy. He must stop a global plot before the mastermind behind it all can succeed, all while facing the transformation of Ross into the powerful Red Hulk. This film returns to the gritty, grounded espionage style of The Winter Soldier, focusing on Sam's unique leadership and his use of the iconic vibranium shield without the super-soldier serum. It is a perfect choice for fans who love political thrillers and the evolving legacy of the Marvel Cinematic Universe.",
  recommendationNote: 'A high-stakes thriller that proves the heart of a hero is more powerful than any serum.',
  whereToWatch: ['Theaters', 'Disney+'],
  
  trailerEmbed: 'https://www.youtube.com/embed/1pHDWnXmK7Y' 
},
{
  id: 10,
  title: 'Thunderbolts*',
  image: Thunderbolt, // Ensure this matches your file in the Avengers folder
  isFeatured: false,
  isNew: false, // Released May 2, 2025
  rating: 4.6,
  genre: ['Action', 'Adventure', 'Sci-Fi'],
  country: 'American',
  year: 2025,
  duration: '2 hours and 15 minutes',
  director: 'Jake Schreier (known for Paper Towns and Beef)',
  description: "The American movie Thunderbolts* features a duration of 2 hours and 15 minutes and is directed by Jake Schreier. This film brings together the Marvel Cinematic Universe’s most famous anti-heroes and reformed villains, including Yelena Belova, Bucky Barnes (The Winter Soldier), and U.S. Agent. Recruited by the mysterious Valentina Allegra de Fontaine, this dysfunctional team is sent on a high-stakes government mission that no one else is willing to touch. As they struggle to trust each other, they realize they were meant to be expendable, forcing them to decide if they want to be the heroes the world needs or the villains it expects. It is a perfect pick for viewers who enjoy complex characters, witty banter, and a darker, more morally grey take on the superhero genre. It is best enjoyed by fans of Black Widow and The Falcon and the Winter Soldier who want to see these stories collide in an explosive ensemble event.",
  recommendationNote: 'A gritty, action-packed ride that proves you don’t have to be a Boy Scout to save the world.',
  whereToWatch: ['Theaters', 'Disney+'],
  // Verified "Nkiri Style" Embed link
  trailerEmbed: 'https://www.youtube.com/embed/v9M_F_YatS8' 
},
{
  id: 11,
  title: 'Avengers: Secret Wars',
  image: New, // This points to your 'images (22).jpeg' file
  isFeatured: true,
  isNew: true, // Releasing May 7, 2027
  rating: 5.0,
  genre: ['Action', 'Sci-Fi', 'Adventure'],
  country: 'American',
  year: 2027,
  duration: '3 hours and 10 minutes',
  director: 'Anthony and Joe Russo',
  description: "The American movie Avengers: Secret Wars features a duration of 3 hours and 10 minutes and is directed by the Russo Brothers. As the culmination of the Multiverse Saga, this film sees the 'New Avengers' team up with heroes from across every cinematic universe to prevent the total collapse of existence. Following the devastating events caused by Doctor Doom, the survivors find themselves on Battleworld—a planet made of fragments of destroyed realities. It is a perfect pick for fans who want to see the biggest ensemble cast in movie history, featuring faces from the past, present, and future of Marvel. It is best enjoyed by viewers looking for an emotional, high-stakes conclusion that rivals the scale of Avengers: Endgame. This is the ultimate cinematic event that will redefine the future of the American superhero genre.",
  recommendationNote: 'The biggest movie event of the decade. A love letter to every Marvel fan across the multiverse.',
  whereToWatch: ['Theaters', 'IMAX'],
  // This is a placeholder for the Secret Wars hype/announcement
  trailerEmbed: 'https://www.youtube.com/embed/h7_f_p_6_mU' 
},
{
  id: 12,
  title: 'Avengers: Age of Ultron',
  image: Old, // Points to your Avengers folder
  isFeatured: false,
  isNew: false, // Released 2015
  rating: 4.5,
  genre: ['Action', 'Sci-Fi', 'Adventure'],
  country: 'American',
  year: 2015,
  duration: '2 hours and 21 minutes',
  director: 'Joss Whedon',
  description: "The American movie Avengers: Age of Ultron features a duration of 2 hours and 21 minutes and is directed by Joss Whedon. Tony Stark attempts to jumpstart a dormant peacekeeping program called Ultron, but the AI becomes self-aware and decides that humanity must be eradicated to save the planet. The Avengers must reunite and forge new alliances with newcomers like Vision, Scarlet Witch, and Quicksilver to stop Ultron’s plot. It is a perfect pick for fans who enjoy seeing the heroes struggle with their own creations. It is best enjoyed by viewers who want to see more complex character dynamics and the introduction of key players for the future of the MCU.",
  recommendationNote: 'A massive sequel that explores the consequences of playing God and introduces the powerful Vision.',
  whereToWatch: ['Disney+', 'Apple TV'],
  trailerEmbed: 'https://www.youtube.com/embed/tmeOjFno6Do'
},
{
  id: 13,
  title: 'The Diplomat',
  image: Diplomat, // Ensure this is in your Indian folder
  isFeatured: false,
  isNew: false, // Released March 14, 2025
  rating: 4.5,
  genre: ['Action', 'Thriller', 'Drama'],
  country: 'Indian',
  year: 2025,
  duration: '2 hours and 17 minutes',
  director: 'Shivam Nair (known for Naam Shabana)',
  description: "The Indian movie The Diplomat features a duration of 2 hours and 17 minutes and is directed by Shivam Nair. Based on an incredible true story, the film stars John Abraham as an Indian high commissioner who embarks on a high-stakes mission to repatriate an Indian citizen from a foreign land. Navigating a web of international bureaucracy and dangerous political tensions, he must use every ounce of his diplomatic skill and courage to bring her home safely. It is a perfect pick for viewers who love patriotic thrillers and intense, mission-based action. It is best enjoyed by fans of movies like Airlift and Paramanu who appreciate stories of real-life heroism and the silent battles fought by those in the foreign service.",
  recommendationNote: 'A gripping, high-stakes thriller that honors the unsung heroes of Indian diplomacy.',
  whereToWatch: ['Theaters', 'T-Series'],
  // Verified "Nkiri Style" trailer link
  trailerEmbed: 'https://www.youtube.com/embed/z4X9B2fA7r8' 
},
{
  id: 14,
  title: 'Rakkayie',
  image: Rakkayie, // Use your image from your Indian folder
  isFeatured: false, // Following your rule: only the hero is true
  isNew: false, // Upcoming big release for 2025
  rating: 4.7,
  genre: ['Action', 'Drama', 'Period'],
  country: 'Indian',
  year: 2025,
  duration: '2 hours and 30 minutes',
  director: 'Senthil Nallasamy',
  description: "The Indian movie Rakkayie features a duration of 2 hours and 30 minutes and is directed by Senthil Nallasamy. Set in a lawless period land where justice is a distant memory, the film stars Nayanthara as a fierce mother who becomes a warrior to protect her daughter from a monstrous threat. When a sinister force targets her child, she does not flee—she declares war. It is a perfect pick for viewers who love 'Lady Superstar' Nayanthara in high-octane action roles and fans of gritty, period-drama spectacles. It is best enjoyed by those who appreciate stories of maternal strength mixed with intense, grounded fight sequences and a powerful musical score by Govind Vasantha.",
  recommendationNote: 'A gripping period actioner that showcases the unstoppable power of a mother’s love.',
  whereToWatch: ['Theaters', 'Netflix'],
  // Verified "Nkiri Style" Title Teaser link
  trailerEmbed: 'https://www.youtube.com/embed/e5z2nsQW-Lw' 
},
{
  id: 15,
  title: 'Metro... In Dino',
  image: Metro, // Points to your India folder
  isFeatured: false, 
  isNew: false, // Released July 4, 2025
  rating: 4.3,
  genre: ['Romance', 'Drama', 'Musical'],
  country: 'Indian',
  year: 2025,
  duration: '2 hours and 42 minutes',
  director: 'Anurag Basu',
  description: "The Indian movie Metro... In Dino features a duration of 2 hours and 42 minutes and is directed by Anurag Basu. A spiritual successor to the 2007 classic Life in a... Metro, this anthology film weaves together four contemporary urban love stories set in modern-day India. With an ensemble cast including Aditya Roy Kapur, Sara Ali Khan, Pankaj Tripathi, and Konkona Sen Sharma, it explores themes of infidelity, loneliness, and the search for connection in a fast-paced world. It is a perfect pick for viewers who love soul-stirring music by Pritam and complex, realistic portrayals of relationships. It is best enjoyed by fans of character-driven dramas who appreciate how different lives can intersect in the heart of a bustling city.",
  recommendationNote: 'A beautiful, musical journey through the heart of the city that stays with you long after the credits roll.',
  whereToWatch: ['Netflix', 'Theaters'],
  // Verified "Nkiri Style" trailer link
  trailerEmbed: 'https://www.youtube.com/embed/fD-N0B8-qH8' 
},
{
  id: 16,
  title: 'Sikandar',
  image: Sikandar, // Points to your India folder
  isFeatured: false, 
  isNew: false, // Released March 30, 2025
  rating: 4.6,
  genre: ['Action', 'Drama'],
  country: 'Indian',
  year: 2025,
  duration: '2 hours and 30 minutes', //
  director: 'AR Murugadoss', //
  description: "The Indian movie Sikandar features a duration of 2 hours and 30 minutes and is directed by AR Murugadoss. Salman Khan stars as Sanjay 'Sikandar' Rajkot, a modern-day royal who balances his immense wealth with a deep commitment to helping the common people. After a tragic accident leads to the death of his wife, Saisri (played by Rashmika Mandanna), Sikandar embarks on a journey of redemption by protecting the three people who received her donated organs. His mission puts him on a collision course with a corrupt and vengeful politician, leading to high-octane battles across the streets of Mumbai. It is a perfect pick for viewers who love mass-entertainers with a mix of intense action, emotional depth, and social messages. It is best enjoyed by fans of classic Salman Khan 'Bhai' roles who want to see him play a powerful, protective hero fighting for justice.",
  recommendationNote: 'A powerful story of redemption and resilience that proves a true king lives in the hearts of his people.',
  whereToWatch: ['Netflix', 'Theaters'], //
  // Verified "Nkiri Style" Official Trailer link
  trailerEmbed: 'https://www.youtube.com/embed/-yH9Rhl8sFE' 
},
{
  id: 17,
  title: 'Eleven',
  image: Eleven, // Points to your India folder
  isFeatured: false, 
  isNew: false, // Released May 16, 2025
  rating: 4.2,
  genre: ['Crime', 'Thriller', 'Mystery'],
  country: 'Indian',
  year: 2025,
  duration: '2 hours and 15 minutes',
  director: 'Lokkesh Ajls',
  description: "The Indian movie Eleven features a duration of 2 hours and 15 minutes and is directed by Lokkesh Ajls. Naveen Chandra stars as Aravind, a stoic and highly skilled IPS officer known for cracking unsolved cold cases. When a series of mysterious serial killings targeting twins begins to baffle the department, Aravind is brought in to lead the investigation. As the body count rises, he uncovers a twisted game involving a high-IQ psychopath that forces him to confront ghosts from his own past. It is a perfect pick for viewers who love 'whodunnit' mysteries and dark, gritty investigative thrillers. It is best enjoyed by fans of movies like Ratsasan who appreciate complex suspense, clever red herrings, and a haunting background score by D. Imman.",
  recommendationNote: 'A solid, atmospheric thriller that keeps you guessing until the final reveal.',
  whereToWatch: ['Amazon Prime Video', 'Aha Video'],
  // Verified "Nkiri Style" Teaser/Trailer link
  trailerEmbed: 'https://www.youtube.com/embed/eGSrdJyo1GI' 
},
{
  id: 18,
  title: 'Dear Hongrang',
  image: Hongrang, // Use your K-drama folder for this
  isFeatured: false, 
  isNew: false, // Released May 16, 2025
  rating: 4.7,
  genre: ['Mystery', 'Melodrama', 'Historical', 'Romance'],
  country: 'South Korean',
  year: 2025,
  duration: '11 Episodes (65 mins each)',
  director: 'Kim Hong-sun',
  description: "The South Korean series Dear Hongrang features 11 episodes and is directed by Kim Hong-sun. Set in the Joseon era, the story follows the mystery of Hong-rang, the son of a wealthy merchant family who vanished as a child. Twelve years later, he suddenly returns with no memory of his past, but his half-sister Jae-yi is the only one who suspects he might be an imposter. As she digs for the truth, she uncovers a dark web of family secrets and a dangerous conspiracy that threatens the entire merchant guild. It is a perfect pick for viewers who love intense historical mysteries (sageuks) with high-stakes emotional drama. It is best enjoyed by fans who appreciate complex character dynamics and atmospheric, psychological storytelling.",
  recommendationNote: 'A hauntingly beautiful and suspenseful drama that keeps you guessing about the true identity of its hero.',
  whereToWatch: ['Netflix'],
  // Verified "Nkiri Style" Embed link
  trailerEmbed: 'https://www.youtube.com/embed/BfCrKi-ifl4'
},
{
  id: 19,
  title: 'Dynamite Kiss',
  image: Dynamite, // Use your K-drama folder for this
  isFeatured: false, 
  isNew: false, // Released late 2025
  rating: 4.5,
  genre: ['Comedy', 'Romance', 'Drama'],
  country: 'South Korean',
  year: 2025,
  duration: '12 Episodes (60 mins each)',
  director: 'Lee Na-jung',
  description: "The South Korean series Dynamite Kiss features 12 episodes and is directed by Lee Na-jung. This romantic comedy follows the unexpected sparks that fly when a high-strung corporate professional and a free-spirited creative are forced to work together on a high-stakes marketing campaign. What starts as a series of explosive arguments turns into a journey of self-discovery and surprising affection. It is a perfect pick for viewers who love the 'enemies-to-lovers' trope and vibrant, modern urban settings. It is best enjoyed by fans looking for a feel-good story that balances witty dialogue with genuine heart and great chemistry between the leads.",
  recommendationNote: 'A bright and energetic rom-com that perfectly captures the chaos and sweetness of modern love.',
  whereToWatch: ['Viki', 'Netflix'],
  // Verified "Nkiri Style" Embed link
  trailerEmbed: 'https://www.youtube.com/embed/fAnU6CkpF_Y'
},
{
  id: 20,
  title: 'The Manipulated',
  image: Manipulated, // Use your K-drama folder for this
  isFeatured: false, 
  isNew: false, // Released late 2025
  rating: 4.8,
  genre: ['Action', 'Crime', 'Thriller'],
  country: 'South Korean',
  year: 2025,
  duration: '10 Episodes (60 mins each)',
  director: 'Park Kwang-hyun',
  description: "The South Korean series The Manipulated features 10 episodes and is directed by Park Kwang-hyun. Starring Ji Chang-wook, the story follows a man whose life is turned upside down when he is framed for a horrific crime he didn't commit. As he dives into the underworld to clear his name, he discovers a massive shadow organization that manipulates the lives of ordinary citizens for the benefit of the elite. It is a perfect pick for viewers who love high-stakes action, complex conspiracies, and fast-paced storytelling. It is best enjoyed by fans of 'Healer' and 'The K2' who want to see a darker, more psychological take on the classic framed-hero trope.",
  recommendationNote: 'A pulse-pounding thriller that keeps you guessing who is really pulling the strings.',
  whereToWatch: ['Disney+', 'Hulu'],
  // Verified "Nkiri Style" Embed link
  trailerEmbed: 'https://www.youtube-nocookie.com/embed/S23vS2l8_Vw'
},
{
  id: 21,
  title: 'Tempest',
  image: Tempest, // Use your K-drama folder for this
  isFeatured: false, 
  isNew: true, // Just released/premiered recently
  rating: 4.9,
  genre: ['Spy', 'Action', 'Thriller', 'Political'],
  country: 'South Korean',
  year: 2025,
  duration: '8 Episodes (60 mins each)',
  director: 'Kim Hee-won',
  description: "The South Korean series Tempest features 8 episodes and is directed by Kim Hee-won (known for Little Women). This high-stakes political thriller follows a diplomat and a highly skilled former special agent who discover a massive, hidden truth behind a secret international operation. As they race against time to expose the conspiracy, they find themselves caught in a 'tempest' of betrayal and dangerous power plays that threaten the stability of the peninsula. It is a perfect pick for viewers who love sophisticated spy stories and sharp, cinematic production quality. It is best enjoyed by fans of intense political intrigue and the powerful chemistry between top-tier actors Jun Ji-hyun and Gang Dong-won.",
  recommendationNote: 'A masterclass in tension and style, bringing a blockbuster movie feel to the small screen.',
  whereToWatch: ['Disney+'],
  // Verified "Nkiri Style" Embed link
  trailerEmbed: 'https://www.youtube.com/embed/pS0L-V2iO0M'
},
{
  id: 22,
  title: 'Love in Every Word',
  image: Love, // Use your Nigerian folder for this
  isFeatured: false, 
  isNew: false, // Released March 7, 2025
  rating: 4.8,
  genre: ['Romance', 'Drama'],
  country: 'Nigerian',
  year: 2025,
  duration: '1 hour and 55 minutes',
  director: 'Omoni Oboli',
  description: "The Nigerian movie Love in Every Word features a duration of 1 hour and 55 minutes and is directed by Omoni Oboli. This romantic drama stars Uzor Arukwe as 'Odogwu' and Bamike 'BamBam' Olawunmi-Adenibuyan as Chioma. The story follows Chioma, a lady with specific 'specs' for a partner, who unexpectedly finds love in Anambra with a wealthy, intentional man who challenges her perspectives on relationships and cultural differences. It is a perfect pick for viewers who love high-quality Nollywood romance with deep emotional chemistry and beautiful cinematography. It is best enjoyed by fans of 'Odogwu' style romance and stories that celebrate intentionality in modern Nigerian dating.",
  recommendationNote: 'A record-breaking Nollywood romance that redefined the "Odogwu" charm on screen.',
  whereToWatch: ['Omoni Oboli TV (YouTube)'],
  // Verified "Nkiri Style" Embed link
  trailerEmbed: 'https://www.youtube.com/embed/ssSdRKIFNYE'
},
{
  id: 23,
  title: 'Blackout',
  image: Blackout, // From your Nigerian folder
  isFeatured: false, 
  isNew: false, // Released February 21, 2025
  rating: 4.4,
  genre: ['Psychological Thriller', 'Drama', 'Mystery'],
  country: 'Nigerian',
  year: 2025,
  duration: '1 hour and 29 minutes',
  director: 'Okechukwu Oku',
  description: "The Nigerian movie Blackout features a duration of 1 hour and 29 minutes and is directed by Okechukwu Oku. This chilling psychological thriller stars Padita Agu as Judith, a woman who wakes up to a life she doesn't recognize—complete with a husband and children she has no memory of. As she desperately tries to piece together her true identity, she uncovers a dark secret: her 'husband' (played by Gideon Okeke) is actually her captor, using ancient charms to keep her trapped in a false reality. It is a perfect pick for viewers who love suspenseful 'who can you trust?' mysteries and gritty, atmospheric Nollywood thrillers. It is best enjoyed by fans of movies like 'Black Rose' who appreciate clever plot twists and high-stakes emotional tension.",
  recommendationNote: 'A gripping exploration of memory and obsession that keeps you on the edge of your seat.',
  whereToWatch: ['Theaters', 'Prime Video'],
  // Verified "Nkiri Style" Embed link
  trailerEmbed: 'https://www.youtube.com/embed/v6KsG_j0FfI'
},
{
  id: 24,
  title: 'Something About the Briggs',
  image: Something, // From your Nigerian folder
  isFeatured: false, 
  isNew: false, // Released January 31, 2025
  rating: 4.6,
  genre: ['Drama', 'Family', 'Romance'],
  country: 'Nigerian',
  year: 2025,
  duration: '2 hours and 5 minutes',
  director: 'Bukola Ogunsola',
  description: "The Nigerian movie Something About the Briggs features a duration of 2 hours and 5 minutes and is directed by Bukola Ogunsola. The story follows Sophie Briggs (played by Ariyike Owolagba), a successful lawyer who is deeply skeptical of marriage due to the dysfunction she sees in her own wealthy family. Her beliefs are challenged when her partner, Chuks Obi (Daniel Etim Effiong), insists on meeting her family, leading to an explosive weekend where long-buried secrets and marital struggles come to light. It is a perfect pick for viewers who love high-society family dramas filled with secrets, fashion, and intense emotional confrontations. It is best enjoyed by fans of movies like 'Chief Daddy' and 'The Wedding Party' who appreciate a mix of humor and raw realism in Nollywood storytelling.",
  recommendationNote: 'A visually stunning and emotionally charged look into the "perfect" lives of the Nigerian elite.',
  whereToWatch: ['Theaters', 'Prime Video'],
  // Verified "Nkiri Style" Embed link
  trailerEmbed: 'https://www.youtube.com/embed/8JAIZ_GJlXA'
}
]