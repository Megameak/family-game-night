# Family game night

`index.html` is the whole game. Put that one file online, open it on a TV or laptop, and everyone scans the code.

## Put it online (once)
Phones can only reach it at an `https://` web address. Any free static host works, for example:
- **Netlify Drop**: sign in at app.netlify.com/drop and drag in a folder that holds `index.html`.
- **GitHub Pages**: put `index.html` in a public repository, then Settings > Pages > deploy from the main branch.

## Play
1. Open the address on the biggest screen and press **Start game night**. Keep that page open; it runs the game.
2. Everyone scans the code and types a name. The first to join is captain and can run things from their phone.
3. Every right answer is worth 1 point. Points carry across every game.

If the big screen is refreshed, choose **Carry on last game**.

## Phone-controlled games
Kart Chaos, Sumo Smash and Gallop Derby use each phone as a controller. When a phone is on the same Wi-Fi as the big screen it links to it directly, which is fastest ("Direct" shows in the corner). Otherwise it uses the relay. The big screen needs a browser with WebGL for the 3D karts; without it, the race shows as a map.
The top three players score 3, 2 and 1 points. Everywhere else, a right answer is 1 point. 3D drawing by three.js (MIT).

## How phones connect
Messages go through a free public relay (EMQX, HiveMQ or Mosquitto, whichever answers first). They are encrypted with a key made from the 6-character game code, so anyone with the code can join. These relays come with no uptime promise.
To use your own relay, add `?broker=wss://your-relay/mqtt` to the address.

## Change it
Quiz questions, facts, films, words, names and drawing prompts are in `src/content.js`. Then run `node build.js` to remake `index.html`.
