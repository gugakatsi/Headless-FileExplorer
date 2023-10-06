"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getRandomIntBetween = void 0;
var getRandomIntBetween = exports.getRandomIntBetween = function getRandomIntBetween(min, max) {
  // Use Math.floor to round down to the nearest integer
  // Use Math.random() to generate a random number between 0 and 1 (exclusive of 1)
  // Multiply by the range (max - min + 1) and add min to ensure the result is within the desired range
  return Math.floor(Math.random() * (max - min + 1)) + min;
};