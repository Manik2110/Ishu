// ============================================================
// 🎂 BIRTHDAY WEBSITE CONFIGURATION FOR ISHA
// ============================================================
// You can edit ALL text, nicknames, complaints, messages,
// eye positions, and animation timings right here in this file!
// No need to touch any other files.
// ============================================================

export const BIRTHDAY_CONFIG = {
  // Basic info
  herName: "Isha",
  nicknames: {
    cute: "Piggy Pumpkin Pie 🐷🎃",
    cheeky: "Scratchy Nutella 🍫",
  },

  // Background music (drop your file at public/song.mp3)
  music: {
    songPath: "/song.mp3",
    volume: 0.18,
    // If public/song.mp3 is missing, fall back to the built-in soft ambient melody
    fallbackToAmbient: true,
  },

  // Page 1: Opening Surprise
  intro: {
    badge: "A tiny surprise for you",
    heading: "Happy Birthday, Ishu",
    subheading: "A small present for my present and possible future...",
    lines: [
      "I wasn't sure what to gift someone who already manages to steal my attention without even trying.",
      "Somewhere between our random laughs, teasing, and late-night talks… you quietly became my favourite distraction.",
      "So I made something small, just to remind you how effortlessly special you are (and how slightly addicted I am to annoying you 😉).",
    ],
    warningLine:
      "⚠️ Warning: Surprise ahead. Side effects may include blushing, uncontrollable smiling, and missing me a little extra. Proceed at your own risk, Scratchy Nutella. 🍫",
    buttonText: "Open your little surprise ✨",
    // Secret password gate (case-sensitive!)
    password: {
      value: "Misha",
      caseSensitive: true,
      label: "Before you step inside — enter the secret password",
      placeholder: "Type the secret word...",
      wrongMessage: "Oops, galat password madam! Try again 😂",
      hints: [
        "Hint 1: Think of the sweetest combination of our names 😉",
        "Hint 2: Starts with 'M', ends with 'a' — 5 letters total.",
        "Hint 3: Capital first letter matters! It's case-sensitive 😄",
      ],
      finalHint:
        "No more hints left 😂 Ask your so-called 'no boyfriend but more than friend'.",
      unlockedMessage: "Unlocked! Welcome in, Piggy Pumpkin Pie ✨",
    },
  },

  // Page 2 - Section A: Birthday Wishes Letter
  letter: {
    envelopeLabel: "For Isha",
    envelopeHint: "Tap the seal to open your letter",
    title: "A Letter for You",
    dateLabel: "Happy Birthday Edition",
    greeting: "Dear Isha, aka Piggy Pumpkin Pie 🐷🎃",
    // Each string below is rendered as a paragraph in the handwritten letter.
    paragraphs: [
      "First of all, HAPPY BIRTHDAYYY! ❤️",
      "Ek aur saal badi ho gayi tum, but I hope tumhari cuteness, pagalpan aur mujhe tang karne ki habits kabhi kam na ho. 😂",
      "I genuinely hope this year brings you everything your heart wishes for. May you achieve all your dreams, find happiness in the smallest things, get endless reasons to smile, and always have the strength to handle whatever life throws your way.",
      "And please, thoda sa apna dimaag bhi use kar liya karo. Sirf mujhe pareshan karne ke liye reserved mat rakha karo. 😭",
      "Also, Scratchy Nutella, I don't know how you manage to be so sweet and so mischievously troublesome at the same time. Sweet toh ho, but that scratchy side of yours... let's just say it has its own special effect. Don't change though, I kinda like that trouble. 🤭",
      "Jokes apart, there's something I want you to know.",
      "I know we're not officially anything right now, and I don't want to rush things or put any pressure on you. But somewhere, quietly, I do wish that someday things might be a little different.",
      "I know you're not mine right now, but if life gives me that chance, I'd genuinely love to make you mine. Not by rushing anything, but by making you feel that choosing me could be something beautiful.",
      "And one more thing...",
      "I know meeting in person might make you a little shy or nervous, but honestly, I really do want to meet you. Texts, calls and all these conversations are lovely, but I'd love to finally see that smile in front of me.",
      "So, no more hiding behind that shyness, okay? Ek baar mil toh lo. I promise, it's not an interview. 😂❤️",
      "Until then, keep smiling, keep annoying me, keep being your wonderfully weird self.",
      "I hope this birthday becomes the beginning of a year filled with beautiful memories, unexpected happiness and everything you've been wishing for.",
    ],
    signOff: "Happy Birthday, Isha.",
    signature:
      "With lots of wishes, a little teasing, and perhaps a little more affection than I usually admit. ❤️",
  },

  // Page 2 - Section B: Playful Complaints Checklist
  complaints: {
    badge: "Terms & Conditions",
    heading: "A few tiny requests, Miss Isha... 😂❤️",
    subheading: "Birthday hai tumhara, toh aaj complaints bhi pyaar se karunga.",
    items: [
      {
        id: 1,
        tag: "Rule #01",
        text: "VC aur texts thode regular kar liya karo. Har baar mujhe hi yaad na dilana pade. I actually like talking to you, you know? ❤️",
      },
      {
        id: 2,
        tag: "Rule #02",
        text: "Beech beech mein ghost mat kiya karo, madam. Main koi background app nahi hoon jo jab mann kiya close kar diya. 😭",
      },
      {
        id: 3,
        tag: "Rule #03",
        text: "Mujhe baar-baar irritate karna thoda kam karo... although I know tumse ye expectation rakhna bhi bekaar hai. 😂",
      },
      {
        id: 4,
        tag: "Rule #04",
        text: "Aur please, gussa thoda kam dilaya karo. Mera patience bhi limited edition hai.",
      },
      {
        id: 5,
        tag: "Rule #05",
        text: "Kabhi-kabhi khud bhi message kar diya karo. It's nice to know ki tumhe bhi mujhse baat karne ka mann karta hai. 🤭",
      },
    ],
    honestLead: "But honestly?",
    honestMessage:
      "I don't want perfect conversations or constant attention. Bas thoda consistency, thodi effort tumhari taraf se, aur woh silly conversations jo bina kisi reason ke smile de jaati hain.",
    buttonText: "Okay, I accept the complaints 😂",
    needAllText: "Pehle sabhi 5 rules tick karo, madam! Ek bhi miss nahi hona chahiye 😂",
    acceptedTitle: "Agreement signed! No excuses accepted. 😂",
    acceptedSubtitle: "Screenshot le liya hai maine. Evidence saved permanently.",
    footer:
      "Terms and conditions may be updated depending on your behaviour. No refunds. No negotiations. 😂❤️",
  },

  // Page 2 - Section C: A Little Romantic Note
  romanticNote: {
    heading: "One thing before you go...",
    paragraphs: [
      "I know we're somewhere in between right now, and honestly, I don't mind letting things take their own time.",
      "But if there's one thing I secretly hope for, it's that someday I won't have to call you just someone special.",
      "Maybe someday, 'mine' won't just be a wish.",
      "Until then, I'd rather enjoy knowing you, making you smile, annoying you a little, and creating memories one conversation at a time.",
      "And yes, I still want that meeting. So consider this your cute little reminder. ❤️",
    ],
    buttonText: "One last surprise for you... ✨",
    lockedButtonText: "Accept the complaints first 🔒",
    lockedWarning: "Pehle upar saare rules accept karo, madam! 😤😂",
  },

  // Page 3: Particle Portrait Reveal
  portrait: {
    // Path relative to /public folder
    imagePath: "/her-photo.jpg",
    openingCaption: "Okay, one last thing...",
    stageCaptions: {
      darkness: "Okay, one last thing...",
      eyes: "Some moments stay with you...",
      assembling: "Piece by piece...",
      complete: "Happy Birthday, Isha ✨",
    },

    // ============================================================
    // EYE COORDINATES (NORMALIZED FROM 0.0 TO 1.0)
    // ============================================================
    // Adjust these if her eyes are slightly higher, lower, wider,
    // or narrower in your photo (/public/her-photo.jpg):
    //   x: 0.0 = left edge, 0.5 = center, 1.0 = right edge
    //   y: 0.0 = top edge,  0.5 = center, 1.0 = bottom edge
    //   rx / ry: horizontal & vertical radius of each eye region
    //
    // Tip: Particles inside these ellipses assemble FIRST during
    // Stage 2, using smaller high-detail particles!
    // ============================================================
    eyes: {
      // Matched to public/her-photo.jpg (900x1600 tilted close-up full-face photo)
      left: { x: 0.70, y: 0.52, rx: 0.09, ry: 0.07 }, // upper eye
      right: { x: 0.82, y: 0.68, rx: 0.09, ry: 0.07 }, // lower eye
      // Full-face region used for the secondary high-detail wave
      faceCenter: { x: 0.58, y: 0.60, rx: 0.36, ry: 0.24 },
    },

    // Particle density tuning (gap-free grid step — smaller = sharper)
    particles: {
      desktopSampleStep: 5, // clean square grid step for outer portrait
      desktopEyeStep: 2, // crisp high-detail step inside eye region
      desktopFaceStep: 3, // fine detail step inside face region
      mobileSampleStep: 6,
      mobileEyeStep: 3,
      mobileFaceStep: 4,
      maxParticlesDesktop: 12000,
      maxParticlesMobile: 6500,
    },

    // Animation stage durations (in milliseconds)
    timing: {
      darknessMs: 1800, // Stage 1: sparse floating lavender dust
      eyesStartMs: 1800, // Stage 2: eye particles begin assembling
      faceStartMs: 4200, // Stage 3: face & portrait progressively assemble
      fullRevealMs: 8200, // Stage 4: crisp hold + final glow
      messageDelayMs: 9200, // Show final message gently after hold
    },

    finalMessage: [
      "Some people make ordinary moments feel a little more special.",
      "I'm glad our paths crossed.",
      "Keep smiling, keep shining, and have the most beautiful year ahead.",
      "And I hope someday we get to make a few beautiful memories beyond these screens too.",
      "Happy Birthday, Isha. ❤️",
    ],
    finalCredit:
      "Made with a little extra effort, a lot of teasing, and genuine affection.",
    replayButtonText: "Replay your surprise ↺",
    fallbackTitle: "Portrait waiting for her photo",
    fallbackText:
      "Drop Isha's photo at public/her-photo.jpg to watch thousands of glowing pixels assemble her portrait right here.",
  },

  // ============================================================
  // PAGE 3: FOUR-SCENE CINEMATIC FINALE
  // ============================================================
  finale: {
    // Scene 1: Mysterious golden dark screen
    scene1: {
      eyebrow: "One last chapter",
      caption: "Some moments deserve to unfold slowly...",
      buttonText: "Open your surprise",
    },

    // Scene 2: Animated ASCII portrait (uses /her-photo.jpg)
    scene2: {
      caption: "Piece by piece, into my favourite view.",
      subcaption: "Glowing characters forming her face from the dark.",
      buttonText: "See our little gallery",
      replayLabel: "Replay ASCII reveal",
    },

    // Scene 3: Interactive Memory Gallery
    // IMPORTANT: Add ONLY your own real photos inside /public/
    // Example: drop photo-2.jpg in public/ and uncomment the block below.
    scene3: {
      heading: "A few moments worth keeping",
      subheading: "Tap any photograph to see it closer.",
      buttonText: "Read the final note",
      items: [
        {
          id: 1,
          src: "/her-photo.jpg",
          caption: "That one smile that effortlessly ruins my focus. ❤️",
          date: "Piggy Pumpkin Pie",
          tilt: "-rotate-1",
        },
        // Add more of your own real photos like this:
        // {
        //   id: 2,
        //   src: "/memory-2.jpg",
        //   caption: "Still one of my favourite memories with you.",
        //   date: "Just us",
        //   tilt: "rotate-2",
        // },
        // {
        //   id: 3,
        //   src: "/memory-3.jpg",
        //   caption: "Forever keeping this one safe.",
        //   date: "Always",
        //   tilt: "-rotate-2",
        // },
      ],
    },

    // Scene 4: Final Romantic Letter (Typewriter + Soft Piano)
    scene4: {
      eyebrow: "Before this night ends",
      letterText:
        "We spend so much time joking, teasing, and pretending everything is casual—but the truth is, you quietly became one of the best parts of my days.\n\nYou make ordinary conversations feel lighter, late nights feel warmer, and even my worst moods a little easier to laugh through.\n\nI don't know exactly what every tomorrow holds, and I never want to rush a single moment of it. I just know I'm genuinely grateful that out of all the noise and timing in this world, I got to know you.",
      closingQuote:
        "Of all the people in this world, I'm glad my story has you in it.",
      closingWish: "Happy Birthday, my Piggy Pumpkin Pie. ❤️",
      // Hidden heart secret message
      secretHeartTitle: "You found the secret note 🤭",
      secretHeartMessage:
        "Even on the days you try to act tough or go quiet, you're still my favourite person to talk to. And yes… I'm still waiting for that real-life meeting. ❤️",
      nextPageButtonText: "Okay pakka last surprise, iske baad kuch nahi 😂🤞✨",
      replayButtonText: "Replay your surprise ↺",
      pianoLabel: "Soft piano",
    },
  },

  // ============================================================
  // PAGE 4: ANIMATED PHOTO COLLAGE (NO ASCII — REAL PHOTOS ONLY)
  // ============================================================
  // Drop 5–10 of her real photos inside /public/ named:
  //   photo-1.jpg, photo-2.jpg, photo-3.jpg ... photo-10.jpg
  // Missing files are skipped automatically — zero broken icons!
  showcase: {
    eyebrow: "Just Her",
    heading: "A few reasons I can't stop smiling",
    subheading: "Watch them open one by one — tap any photo to see it closer.",
    items: [
      {
        id: 0,
        src: "/her-photo.jpg",
        caption: "That one smile that effortlessly ruins my focus. ❤️",
        tag: "Chapter 01",
      },
      {
        id: 1,
        src: "/photo-1.jpg",
        caption: "Seriously, how is it fair to look this good without even trying?",
        tag: "Chapter 02",
      },
      {
        id: 2,
        src: "/photo-2.jpg",
        caption: "A tiny bit of innocence, a whole lot of trouble. Classic Piggy Pumpkin Pie. 🐷",
        tag: "Chapter 03",
      },
      {
        id: 3,
        src: "/photo-3.jpg",
        caption: "Thodi sweet, thodi scratchy… aur poori dangerous. 🍫",
        tag: "Chapter 04",
      },
      {
        id: 4,
        src: "/photo-4.jpg",
        caption: "If you ever wondered why I reply so fast—this face is the reason. 🤭",
        tag: "Chapter 05",
      },
      {
        id: 5,
        src: "/photo-5.jpg",
        caption: "Main character energy, bina kisi effort ke.",
        tag: "Chapter 06",
      },
      {
        id: 6,
        src: "/photo-6.jpg",
        caption: "Bas aise hi muskurati raha karo, achha lagta hai mujhe.",
        tag: "Chapter 07",
      },
      {
        id: 7,
        src: "/photo-7.jpg",
        caption: "My favourite view—even when it's just on my phone screen. ❤️",
        tag: "Chapter 08",
      },
      {
        id: 8,
        src: "/photo-8.jpg",
        caption: "Note to self: stay calm. Failed immediately.",
        tag: "Chapter 09",
      },
      {
        id: 9,
        src: "/photo-9.jpg",
        caption: "Same vibe, new year—hope I get to see this smile in person soon.",
        tag: "Chapter 10",
      },
      {
        id: 10,
        src: "/photo-10.jpg",
        caption: "And honestly… still not tired of looking at you. Happy Birthday, Isha. ❤️",
        tag: "Forever Cute",
      },
    ],
    closingLine: "Every single version of you is my favourite one.",
    closingSub: "Happy Birthday again, Piggy Pumpkin Pie. ❤️",
    replayCollageText: "Replay photo reveal",
    replayAllText: "Replay your surprise ↺",
  },
};
