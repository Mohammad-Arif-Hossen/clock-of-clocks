# Clock Made of Clocks

A visually stunning clock visualization built with TypeScript and Vite, where time is displayed using a grid of smaller clocks.

## Original Creator Credit

This project is based on the original concept created by [triaji-dev](https://github.com/triaji-dev). The original repository can be found at: https://github.com/triaji-dev/clock-of-clocks

I have copied and built upon this original work, with modifications and enhancements to create this version.

## Features

- Displays time using a grid of smaller clocks
- 12-hour format by default (press 'H' to toggle to 24-hour format)
- Date display at the bottom
- Particle system background (press 'P' to toggle on/off)
- Hover animations on clock elements
- Responsive design that adapts to different screen sizes

## Setup

```bash
bun install
bun run dev
```

## Controls

- **H key**: Toggle between 12-hour and 24-hour time formats
- **P key**: Toggle particle system on/off
- **Mouse hover**: Hover over clock elements for interactive animations

## Customization

You can customize the appearance by modifying the CSS variables in `styles.css`:
- `--cell-size`: Size of individual clock cells
- `--cell-background-color`: Background color of clock cells
- `--cell-border-color`: Border color of clock cells
- `--hand-color`: Color of clock hands
- `--field-gap`: Gap between time digit groups
- `--hover-scale`: Scale factor for hover effects

## Deployment

This project can be deployed to any static hosting service. For deployment to Railway, the project includes a `railway.toml` configuration file.

To build for production:
```bash
bun run build
```

To preview the production build:
```bash
bun run preview
```