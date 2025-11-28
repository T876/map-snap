import { colord, extend } from 'colord';
import mixPlugin from 'colord/plugins/mix';
import harmoniesPlugin from 'colord/plugins/harmonies';

extend([mixPlugin, harmoniesPlugin]);

export const defaultStyle = {
  water: '#aadaff',
  landscape: '#f5f5f5',
  road: '#ffffff',
  poi: '#e6e6e6',
  transit: '#e6e6e6',
  administrative: '#e6e6e6',
  text: '#000000',
  labelsEnabled: true,
};

export const generateMapStyle = (styleConfig) => {
  const { water, landscape, road, poi, transit, administrative, text, labelsEnabled } = styleConfig;

  const styles = [
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [{ color: water }],
    },
    {
      featureType: 'landscape',
      elementType: 'geometry',
      stylers: [{ color: landscape }],
    },
    {
      featureType: 'road',
      elementType: 'geometry',
      stylers: [{ color: road }],
    },
    {
      featureType: 'poi',
      elementType: 'geometry',
      stylers: [{ color: poi }],
    },
    {
      featureType: 'transit',
      elementType: 'geometry',
      stylers: [{ color: transit }],
    },
    {
      featureType: 'administrative',
      elementType: 'geometry',
      stylers: [{ color: administrative }],
    },
    {
      elementType: 'labels.text.fill',
      stylers: [{ color: text }],
    },
    {
      elementType: 'labels.text.stroke',
      stylers: [{ visibility: 'off' }], // Clean look
    },
  ];

  if (!labelsEnabled) {
    styles.push({
      elementType: 'labels',
      stylers: [{ visibility: 'off' }],
    });
  }

  return styles;
};

export const generateTheme = (seedColor) => {
  const base = colord(seedColor);

  // Generate a monochromatic or analogous theme
  const isDark = base.isDark();

  return {
    water: base.alpha(0.8).toHex(),
    landscape: isDark ? base.darken(0.1).toHex() : base.lighten(0.1).toHex(),
    road: isDark ? base.lighten(0.1).toHex() : base.lighten(0.2).toHex(),
    poi: isDark ? base.darken(0.05).toHex() : base.lighten(0.05).toHex(),
    transit: isDark ? base.darken(0.05).toHex() : base.lighten(0.05).toHex(),
    administrative: isDark ? base.darken(0.05).toHex() : base.lighten(0.05).toHex(),
    text: isDark ? '#ffffff' : '#000000',
    labelsEnabled: true,
  };
};
