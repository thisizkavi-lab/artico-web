# Vocabulary 01 world atlas

Made with [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)
public-domain vector data, tag v5.1.1. The 1:110m physical land file is the
backdrop. Selectable areas come from the 1:50m Admin 0 country and marine
polygons; small areas not given a polygon use the 1:50m tiny-country points.
These files are available from the upstream
[geojson directory](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.1/geojson).

The country list follows the [UN convention of 193 members and two observers](https://www.un.org/en/model-united-nations/un-glance).
Dependencies, associated states and other map places are shown in their own
group; map labels and outlines do not represent a position on sovereignty or
maritime jurisdiction. Water labels come from Natural Earth; oceans group
their geographic north/south segments. This is a study map, not for navigation.
Projection: Equal Earth (Šavrič, Patterson and Jenny, 2018; DOI 10.1080/13658816.2018.1504949).

The app does not contact a map service. To regenerate the local geometry,
pass the four Natural Earth files to scripts/build-vocabulary-world-map.py.
Place names and everyday examples are editable in work/vocabulary-atlas.

## Flags and pronunciation

Atlas flags are packaged locally from [flag-icons 7.8.0](https://github.com/lipis/flag-icons/tree/v7.8.0)
under its [MIT license](atlas-flags/LICENSE); the existing lesson card assets
remain unchanged. Switzerland and Vatican City use the square versions.
Afghanistan follows the flag shown by its UN mission in its official
submissions; the national flag used by the authorities in Afghanistan is
different. New Caledonia and Western Sahara do not show a single flag.
Flags illustrate a place and do not imply a sovereignty judgment.

Artico's existing country and demonym recordings are unchanged. Atlas names
without a course recording, and the new example sentences, are spoken
only on request with an installed English text-to-speech voice marked as
local by the browser. No remote speech service is selected in the atlas.
