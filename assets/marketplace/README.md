# Marketplace images

The thumbnail and five gallery images are 1920 x 960 PNGs. Their editable
SVG sources refer to the plugin's action icons, the original light
illustration, and cropped Stream Deck settings screenshots in `source/`.
The screenshots have their device serial numbers removed and appear at
their original pixel size. Keep the SVGs with their linked source files;
viewers that block linked images may not display the complete artwork.

To re-export an image with Inkscape, run from the repository root:

```powershell
inkscape assets\marketplace\thumbnail.svg --export-filename=assets\marketplace\thumbnail.png
```

Repeat with each `gallery-*.svg` file and its matching `.png` filename.
Declare AI assistance when submitting this media to Elgato Marketplace.
