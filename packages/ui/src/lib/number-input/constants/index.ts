// re for -0, -0., -0.0, -0.00, -0.000 ... strings
export const partialNegativeNumberPattern = /^-0(\.0*)?$/;

// re for 01, 006, 0002 ... and negative counterparts
export const leadingZerosPattern = /^-?0\d+$/;
