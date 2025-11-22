/**
 * Furniture calculation utilities based on interior design standards
 */

// Unit conversion helpers
export const feetToMeters = (feet) => feet * 0.3048;
export const metersToFeet = (meters) => meters / 0.3048;
export const feetToInches = (feet) => feet * 12;

/**
 * Calculate maximum sofa length
 * Rule: Sofa should be about 2/3 of the wall width to allow for walkways and balance
 * @param {number} roomWidth - Room width in feet
 * @returns {number} Maximum sofa length in feet
 */
export const calculateMaxSofaLength = (roomWidth) => {
  return Math.round((roomWidth * 2 / 3) * 10) / 10; // Round to 1 decimal
};

/**
 * Calculate ideal TV size based on viewing distance
 * Rule: TV diagonal = viewing distance / 1.5 (for optimal viewing experience)
 * Viewing distance = room length - sofa depth (typically 3 feet)
 * @param {number} roomLength - Room length in feet
 * @returns {number} Ideal TV diagonal size in inches
 */
export const calculateIdealTVSize = (roomLength) => {
  const sofaDepth = 3; // Average sofa depth in feet
  const viewingDistanceFeet = Math.max(roomLength - sofaDepth, 5); // Minimum 5 feet
  const viewingDistanceInches = feetToInches(viewingDistanceFeet);
  const tvDiagonal = viewingDistanceInches / 1.5;
  
  // Round to nearest common TV size
  const commonSizes = [32, 40, 43, 50, 55, 65, 75, 85];
  const nearest = commonSizes.reduce((prev, curr) => 
    Math.abs(curr - tvDiagonal) < Math.abs(prev - tvDiagonal) ? curr : prev
  );
  
  return nearest;
};

/**
 * Calculate recommended rug dimensions
 * Rule: Rug should be 18-24 inches smaller than room on each side
 * This leaves a border of flooring visible around the edges
 * @param {number} roomLength - Room length in feet
 * @param {number} roomWidth - Room width in feet
 * @returns {object} Rug dimensions {length, width} in feet
 */
export const calculateRugDimensions = (roomLength, roomWidth) => {
  const borderSize = 2; // 2 feet (24 inches) on each side
  const rugLength = Math.max(roomLength - (borderSize * 2), 4);
  const rugWidth = Math.max(roomWidth - (borderSize * 2), 3);
  
  return {
    length: Math.round(rugLength * 10) / 10,
    width: Math.round(rugWidth * 10) / 10
  };
};

/**
 * Calculate all furniture recommendations at once
 * @param {number} length - Room length in feet
 * @param {number} width - Room width in feet
 * @param {number} height - Room height in feet
 * @returns {object} All recommendations
 */
export const calculateAllRecommendations = (length, width, height) => {
  return {
    maxSofaLength: calculateMaxSofaLength(width),
    idealTVSize: calculateIdealTVSize(length),
    rugDimensions: calculateRugDimensions(length, width),
    viewingDistance: Math.max(length - 3, 5)
  };
};
