# Transak Calldata Decompressor

A utility tool to decompress and decode calldata from Transak checkout URLs. This script takes compressed, base64-encoded calldata and decompresses it to reveal the original transaction data.

## Description

This Node.js utility is designed to reverse the compression process used by Transak for encoding transaction calldata in checkout URLs. The calldata goes through multiple encoding layers:

1. **Compression**: Original data is compressed using gzip/deflate
2. **Base64 Encoding**: Compressed data is encoded to base64
3. **URL Encoding**: Base64 string is URL-encoded for safe transmission in URLs

This tool reverses all these steps to reveal the original calldata.

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## Usage

Run the script with the encoded calldata as a command line argument:

```bash
node index.js "<encodedCalldata>"
```

### Example

```bash
node index.js "eJzFkMsNwzAMQ1eSbH2scRxanqHjNx3AQBEd8m48PBISfYzSyLbRAZka4%2FKE%2B8VqbS5a2xdMJluzUKTAxzz5%2F5E1nVvRP55PHRIBlYbcmn0wJ3PcyWkNgPpS9K7xfFwglzzXf3Dx%2FXdDteDl%2Fbf9KuX9L9KGvoY%3D"
```

### Output

The script will display:

- URL decoded string
- Base64 decoded data length
- Decompressed calldata (the final result)

## How It Works

1. **URL Decoding**: Converts URL-encoded characters (like `%2F` → `/`, `%3D` → `=`)
2. **Base64 Decoding**: Converts base64 string back to binary data
3. **Decompression**: Uses the `pako` library to decompress the gzip/deflate compressed data
4. **String Conversion**: Converts the final binary data to a readable string

## Dependencies

- **pako**: A high-speed zlib port to JavaScript for compression/decompression

## Error Handling

The script includes error handling for:

- Missing command line arguments
- Invalid encoded data (will throw errors during decoding/decompression)
