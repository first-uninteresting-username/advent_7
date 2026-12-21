# Advent 7

[Try it here (Hack Club Auth protected)](advent_7.iameasytoremember.com)

My project for day 7 of Hack Club Advent.

We were supposed to create a websites for others to leave messages on.
I created an infinitely scrolling canvas with items made in fullstack bun with tailwind css and preact.

## Controls

T - place text
I - place image (filechooser)

Use LMB or enter to place, esc to dismiss.

## Running locally

Copy `assets/compose.yaml` and `assets/.env.example`, rename latter to `.env` (make sure they're in the same dir), fill with your values and use your favourite compose manager to deploy.

## Disclaimer

For the love of santa, DO NOT RUN THIS. I'm convinced it has a RCE or something with how sloppy it is. I purposely left out multiple security vulnereblities, because I didn't have the time to fix them.

## License

This project is licensed under the [GNU AGPL v3.0](LICENSE).
