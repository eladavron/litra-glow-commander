# Marketplace images

The thumbnail and three gallery images are 1920 x 960 PNGs. Their editable
SVG sources refer to the plugin's action icons and the original light
illustration in `source/`. The settings panels are illustrations, not
screenshots; their device names are examples.

To re-export an image with Inkscape, run from the repository root:

```powershell
inkscape assets\marketplace\thumbnail.svg --export-filename=assets\marketplace\thumbnail.png
```

Repeat with each `gallery-*.svg` file and its matching `.png` filename.
Declare AI assistance when submitting this media to Elgato Marketplace.
