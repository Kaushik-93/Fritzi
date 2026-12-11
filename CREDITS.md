# Content credits

`src/lessons/vocab-bank.json` is generated (`scripts/build-vocab-bank.mjs`) from the
A1/A2/B1 vocabulary lists in [abdullahbutt/deutsch-lernen-goethe-a1-c2](https://github.com/abdullahbutt/deutsch-lernen-goethe-a1-c2)
("WordFeather"), licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).

Changes made: the markdown vocabulary tables were parsed into a flat JSON structure
(`{ id, level, german, english, example, exampleTokens, topic }`) for use in this app's
offline lesson engine. Non-commercial use only, per the source license.
