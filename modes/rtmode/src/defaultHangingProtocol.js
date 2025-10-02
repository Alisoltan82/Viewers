// const defaultHangingProtocol = [
//   {
//     id: 'default',
//     name: 'Fallback Protocol',
//     protocolMatchingRules: [],
//     displaySetSelectors: [
//       {
//         id: 'anySeries',
//         rules: [
//           {
//             id: 'match-all',
//             attribute: 'SeriesDescription',
//             constraint: { contains: '' }, // matches everything
//           },
//         ],
//       },
//     ],
//     stages: [
//       {
//         name: 'Simple Layout',
//         viewports: [
//           {
//             viewportOptions: {
//               type: 'stack',
//               toolGroupId: 'default',
//             },
//             displaySets: [{ id: 'anySeries' }],
//           },
//         ],
//       },
//     ],
//   },
// ];

// export default defaultHangingProtocol;


// extensions/mammo/src/defaultHangingProtocol.js
const defaultHangingProtocol = [
  {
    id: 'default',
    name: '1x1 Fallback (safe)',
    protocolMatchingRules: [],
    displaySetSelectors: [
      {
        id: 'ANY',
        rules: [
          // match literally anything so the very first layout never gets an empty array
          { id: 'any', attribute: 'SeriesDescription', constraint: { contains: '' } },
        ],
      },
    ],
    stages: [
      {
        name: 'Single View',
        viewportStructure: {
          layoutType: 'grid',
          properties: { rows: 1, columns: 1 },
        },
        viewports: [
          {
            viewportOptions: { type: 'stack', toolGroupId: 'default' },
            displaySets: [{ id: 'ANY' }],
          },
        ],
      },
    ],
  },
];

export default defaultHangingProtocol;

