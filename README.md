# Exploded View

Inspect a component in Chrome by separating its text, icons, borders, backgrounds and shadows. Rotate the view, measure spacing and copy the CSS behind a layer.

## Try it in desktop Chrome

1. Download and extract this repository or use a local copy.
2. In `chrome://extensions`, turn on **Developer mode** and select **Load unpacked**.
3. Choose the `extension` folder containing `manifest.json`. Keep the folder in place.
4. On a regular website, click the Exploded View icon and select a component.

Drag to rotate, scroll to zoom and use the slider to separate the layers. Click a layer to inspect its CSS. Press **M** to measure, **↑** to expand to a parent, **↓** to return and **Esc** to close. Press **/** for tools.

The layers are a visual model of page styles. Complex effects may look different. Embedded frames appear as placeholders. Chrome restricts access to some pages.

## Privacy

The inspector runs on demand in the active tab. Page text and form values can appear. Reusing styles can cause the browser to load page resources. Copied CSS may include private URLs. **S** saves a PNG of the whole visible tab, including surrounding content. Review it before sharing.

Read the [privacy policy](docs/index.html). The extension uses only `activeTab` and `scripting`. The files in `extension/` are the complete runnable version 1.0.0. No build step is required.
