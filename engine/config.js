
"use strict";

/*
 * Amu Sony PS4 Host Configuration
 * Target: Firmware 14.05
 *
 * Configuration only — not an exploit engine.
 */

window.AmuSonyConfig = Object.freeze({
  name: "Amu Sony PS4 Host",
  version: "1.0.0",

  targetFirmware: "14.05",

  supportedFirmware: [
    "14.05"
  ],

  brand: {
    name: "عمو سوني",
    slogan: "عمو سوني لديكم لا خوف عليكم",
    logo: "../logo.png"
  },

  engine: {
    integrated: false,
    verified: false,
    goldhenLoaded: false
  },

  settings: {
    automaticFirmwareDetection: true,
    enableJailbreakButton: false,
    requireHardwareValidation: true
  }
});
