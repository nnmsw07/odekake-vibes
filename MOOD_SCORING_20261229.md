# STEP 1 mood refresh (2026-12-29)

The three mood choices no longer alias existing activity tags. STEP 2 activity
scores and the audience, age, weather, duration, travel and availability gates
are unchanged. Scores use existing catalog seed values, not a live weather API.

- **季節を心地よく楽しみたい / Enjoy the season**: in hot weather or June–September,
  55% heat resilience, 30% cool vibe, 15% max(indoor, water contact). In cold
  weather or December–February, 75% indoor, 25% rain resilience (shelter proxy).
  In rain, 70% rain resilience, 30% indoor. Otherwise, 45% outdoor, 35% greenery,
  20% scenic. Explicit hot/cold/rain wins over the Tokyo calendar; unspecified
  weather follows the season. Indoor is a proxy for shelter, not proof of heating.
- **いつもと違う日にしたい / Something different**: 65% extraordinary seed,
  20% max(hands-on, creative sensory), 15% max(culture, scenery, animal contact,
  hands-on). Not limited to workshops.
- **のんびりしたい / Take it slow**: 40% relax seed, 20% quietness, 15% rest,
  15% low walking load, 10% low planning friction. When travel time and a travel
  limit are available, blend 10% travel fit into the mood score.

The first mood receives the normal first-vibe weight (1.0); additional activity
weights remain 0.7 each. For a single STEP 1 mood, the best/adventure/easy slots
keep a 75-point mood floor when at least three eligible recommendation groups
satisfy it (all ten when at least ten groups satisfy it); sparse inventories
retain the original fallback behavior. Comfortable plans prefer climate-fitting
companions and curated plans with every stop scoring at least 55.

Four seasonal illustrations and two mood-specific illustrations are local WebP
assets in assets/mood-v20261229/. Rain uses the sheltered winter greenhouse
illustration; images are thematic AI illustrations, not venue photos. Both
languages use the same profile and weather defaults. The Japanese hot-weather
default from an older summer release is reset before applying URL presets.
