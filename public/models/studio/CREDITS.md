# Artico conversation cast

Character meshes, textures, and motion are adapted from [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), copyright (c) 2020 Microsoft. See [the MIT license](LICENSE-ROCKETBOX.md). The assets use the [Rocketbox Three.js conversion, version 0.1.2](https://github.com/ch-bas/rocketbox-threejs/releases/tag/v0.1.2). This project has no affiliation with Microsoft.

Five portrait rigs are paired with eight outfits. The spoken scenes share the same character assignments in every language. Each local model retains 15 speech shapes and 10 expressions. The motion files contain shortened, looping performances for listening, speaking, and sitting at a table or on a chair.

## Rebuilding assets

The site uses the committed GLBs and motion JSON directly. To reproduce them, extract the mid and animations archives from the release above. For the model conversion only, copy `scripts/build-studio-cast.mjs` to a separate tools directory and install `@gltf-transform/core@4.5.1`, `@gltf-transform/extensions@4.5.1`, `@gltf-transform/functions@4.5.1` and `meshoptimizer@1.3.0` there. From the repository root, run the two commands with the appropriate paths.

```sh
node /path/to/tools/build-studio-cast.mjs /path/to/mid public/models/studio
node scripts/build-studio-motion.mjs /path/to/animations
```

The English lip sync rules were adapted from [TalkingHead](https://github.com/met4citizen/TalkingHead). See [the TalkingHead license](LICENSE-TALKINGHEAD.txt).

The optional locomotion/action JSON is extracted from the same SHA-256-verified Rocketbox animation GLBs using `scripts/import-scene-motion.mjs`. It adds the original stroll, wave, phone talk and phone text takes; only the stroll is activated in the first walking-scene pilot. Horizontal locomotion is removed for a camera-tracking shot, while recorded joint motion is preserved.
