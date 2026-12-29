/* THINGS I'VE BUILT
   The "Things I've Built" section shows whatever is in this list and hides when it is empty.

   To add one, upload a tall screenshot to the same place as this file, then copy this
   block between the [ and ] and fill it in. Put a comma between projects.

  {
    id: "my-project",            // lowercase letters and dashes only
    live: false,                 // true gives the project its own page
    image: "my-project.jpg",     // the screenshot's file name
    imageDark: "",               // optional second screenshot for visitors in dark mode
    alt: "What the screenshot shows",
    title: "My project",
    line: "One sentence on what it does.",
    problem: "Why I made it.",
    choices: ["A decision I made", "Another decision"],
    learned: "What I learned.",
    built: "How I built it.",
    link: "",                    // the address people should open
    linkText: "Open it"
  }
*/

window.PROJECTS = [
  {
    id: "gap-board",
    live: true,
    image: "gap-board.jpg",
    imageDark: "gap-board-dark.jpg",
    alt: "The Gap Board page with sample prices, listing games by start time with the gap between Polymarket and Vegas odds",
    title: "Gap Board",
    line: "Compares Polymarket prices with Vegas odds for NFL and NBA games and rates each gap out of five stars.",
    problem: "Polymarket and sportsbooks both put a price on the same game. I wanted a quick way to see when they disagree, and whether the gap is still there after fees.",
    choices: [
      "List games by start time, and put the best gap of the day in the headline",
      "Rate each gap with five plain checks that anyone can open and read",
      "Give zero stars when a gap fails a check, even if that leaves no good picks that day",
      "Run on free data, updated several times a day"
    ],
    learned: "I expected to find lots of gaps between Polymarket and Vegas. But Vegas odds have the sportsbook's cut built in, and once I took that out, the two mostly agreed. At launch, not one gap was big enough to earn a star. It's the same challenge as picking stocks: the price already reflects what most people know, so the real work is figuring out what it assumes and having a good reason to disagree.",
    built: "I built it with Claude. It takes the sportsbooks' cut out of their odds, finds the middle price, then compares it with Polymarket after the fee. GitHub updates the odds on a schedule.",
    link: "https://donatogiuseppi.github.io/gap-board/",
    linkText: "Open Gap Board"
  }
];
