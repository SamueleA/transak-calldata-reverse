const pako = require("pako");

// Get the encoded calldata from command line arguments
const encodedCalldata = process.argv[2];

if (!encodedCalldata) {
  console.error(
    "Error: Please provide the encoded calldata as a command line argument"
  );
  console.error("Usage: node index.js <encodedCalldata>");
  process.exit(1);
}

// URL decode first (the %2F and %3D are URL encoded / and =)
const urlDecoded = decodeURIComponent(encodedCalldata);
console.log("URL decoded:", urlDecoded);

// Base64 decode
const base64Decoded = atob(urlDecoded);
console.log("Base64 decoded length:", base64Decoded.length);

// Convert to Uint8Array for pako
const uint8Array = new Uint8Array(base64Decoded.length);
for (let i = 0; i < base64Decoded.length; i++) {
  uint8Array[i] = base64Decoded.charCodeAt(i);
}

// Decompress using pako
const decompressed = pako.inflate(uint8Array, { to: "string" });
console.log("Decompressed calldata:", decompressed);
