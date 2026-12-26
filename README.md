# The Bride Test

Design a premium, modern bridal shower quiz website called “Lachu vs. The Bride Test”.

The experience should feel like an elegant digital wedding invitation mixed with a playful intelligence assessment.

Visual direction:
- Deep navy and royal blue background
- Soft blush pink accents
- Ivory/white typography
- Elegant editorial serif font for headings
- Clean modern sans-serif font for body text
- Subtle gold details are allowed, but keep navy and blush as the main colors
- Sophisticated, romantic, playful, and slightly dramatic
- Avoid childish wedding clipart, excessive flowers, gradients, or generic dashboard styling

Main layout:
- Full-screen responsive website
- Centered large rounded rectangular quiz card
- Card should have a subtle thin border, soft shadow, and dark navy glass-like surface
- Large comfortable padding
- Desktop layout should feel like a luxury invitation card
- Mobile layout should become a full-width rounded card with comfortable spacing
- No content should touch the edges
- Everything must be perfectly aligned and balanced

Quiz screen:
- Top row:
  - Small “← Back” pill button on the left
  - “QUESTION 1 / 10” on the right
  - Use a small uppercase monospaced or letter-spaced font
- Add a thin progress bar below the top row
- Large muted blush question number, such as “01”
- Elegant serif question title
- Large readable question text underneath
- Three or four large answer cards stacked vertically
- Each answer card should include:
  - Circular letter badge: A, B, C, D
  - Answer text
  - Large rounded corners
  - Subtle navy border
  - Hover state with slight horizontal movement
  - Selected state with blush border and soft blush background
- Answer options must be easy to tap on mobile
- Selecting an answer should immediately move to the next question with a smooth fade/slide transition

Opening screen:
- Small uppercase label: “A VERY IMPORTANT ASSESSMENT”
- Large centered title:
  “Lachu vs.”
  “The Bride Test”
- “The Bride Test” should be italic blush serif text
- Subtitle:
  “10 questions stand between you and your happily ever after. Unfortunately.”
- A blush rounded button:
  “Begin the test →”

Evaluation screen after question 10:
- Show a smaller centered card
- Heading: “Evaluation in progress...”
- Animated circular spinner
- Percentage counter
- Horizontal progress bar
- Playful messages:
  - “Analysing answers...”
  - “Checking common sense...”
  - “Consulting absolutely nobody...”
  - “Questioning the candidate’s decisions...”

Final screen:
- Show:
  “One last thing...”
- Text:
  “You’ve passed all the tests. But there’s someone who has something to tell you.”
- Large line:
  “A message from your soon-to-be husband ❤️”
- Add a prominent clickable link/button:
  “[ CLICK TO WATCH YOUR SURPRISE ]”
- The button should open or play a video in a centered modal/full-screen video player
- Include a “Take it again” option below

Important UX requirements:
- Make the site feel polished and wedding-themed
- Use smooth but subtle animations
- Keep the UI fast and lightweight
- Make all screens responsive for desktop, tablet, and mobile
- Avoid excessive visual clutter
- Preserve strong contrast and accessibility
- Do not use the exact blue from the reference wedding card; use a slightly lighter royal/navy blue instead
- Generate all major states: opening screen, quiz screen, evaluation screen, final surprise screen, and video modal

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b03610b7-a6ef-5c48-991a-ee0b4dfa2067).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
