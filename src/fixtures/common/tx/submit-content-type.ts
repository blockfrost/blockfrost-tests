import { expect } from 'vitest';

// `tx/submit` takes a body under `application/cbor` alone, read as a media
// type: in any letter case and with parameters. It answers 415 to a body under
// no content type or another one. Blockfrost names the type it refuses in the
// message for some types only, so the `application/octet-stream` case takes
// the message with or without it.

export default [
  {
    id: 'tx-submit-body-under-no-content-type_65373de66591',
    testName: 'tx/submit - body under no content type',
    endpoints: ['tx/submit'],
    postBody: 'invalid CBOR',
    response: {
      error: 'Unsupported Media Type',
      message: 'Unsupported Media Type',
      status_code: 415,
    },
  },
  {
    id: 'tx-submit-body-under-text-plain_65373de66591',
    testName: 'tx/submit - body under text/plain',
    endpoints: ['tx/submit'],
    postBody: 'invalid CBOR',
    headers: { 'Content-Type': 'text/plain' },
    response: {
      error: 'Unsupported Media Type',
      message: 'Unsupported Media Type: text/plain',
      status_code: 415,
    },
  },
  {
    id: 'tx-submit-body-under-application-octet-stream_65373de66591',
    testName: 'tx/submit - body under application/octet-stream',
    endpoints: ['tx/submit'],
    postBody: 'invalid CBOR',
    headers: { 'Content-Type': 'application/octet-stream' },
    response: {
      error: 'Unsupported Media Type',
      message: expect.stringMatching(/^Unsupported Media Type(: application\/octet-stream)?$/),
      status_code: 415,
    },
  },
  {
    id: 'tx-submit-cbor-media-type-in-another-case-and-with-a-parameter_65373de66591',
    testName: 'tx/submit - CBOR media type in another case and with a parameter',
    endpoints: ['tx/submit'],
    postBody: 'invalid CBOR',
    headers: { 'Content-Type': 'Application/CBOR; charset=utf-8' },
    response: {
      error: 'Bad Request',
      // the submit API's reason on Blockfrost, the node's on other backends
      message: expect.any(String),
      status_code: 400,
    },
  },
];
