// import { hotkeys } from '@ohif/core';
// import { id } from './id';
// // import { toolbarModule } from '@ohif/extension-default';
// // const toolbarButtons = toolbarModule?.toolbarButtons || [];

// import toolbarButtons from './toolbarButtons.js';





// const ohif = {
//   layout: '@ohif/extension-default.layoutTemplateModule.viewerLayout',
//   sopClassHandler: '@ohif/extension-default.sopClassHandlerModule.stack',
//   rtHandler: '@ohif/extension-cornerstone-dicom-rt.sopClassHandlerModule.dicom-rt',
//   pdfHandler : '@ohif/extension-dicom-pdf.sopClassHandlerModule.dicom-pdf',
//   srHandler: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr',
//   leftPanel: '@ohif/extension-default.panelModule.seriesList',
//   rightPanel: 'mammo.panelModule.PredictPanel', // ✅ your custom right panel
// };

// const cornerstone = {
//   viewport: '@ohif/extension-cornerstone.viewportModule.cornerstone',
// };

// const rtViewport = '@ohif/extension-cornerstone-dicom-rt.viewportModule.dicom-rt';
// const srViewport = '@ohif/extension-cornerstone-dicom-sr.viewportModule.dicom-sr';
// const pdfViewport = '@ohif/extension-dicom-pdf.viewportModule.dicom-pdf';



// const extensionDependencies = {
//   '@ohif/extension-default': '^3.0.0',
//   '@ohif/extension-cornerstone': '^3.0.0',
//   '@ohif/extension-measurement-tracking': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-sr': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-seg': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-pmap': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-rt': '^3.0.0',
//   '@ohif/extension-dicom-pdf': '^3.0.1',
//   '@ohif/extension-dicom-video': '^3.0.1',
//   mammo: '^0.0.1', // ✅ matches your extension name
// };

// function modeFactory({ modeConfiguration }) {
//   return {
//     id,
//     routeName: 'mammo',
//     displayName: 'Mammogram Mode',

//     onModeEnter: ({ servicesManager }) => {
//       const { measurementService, toolbarService } = servicesManager.services;

//       measurementService.clearMeasurements();

//       // Register toolbar buttons
//       toolbarService.addButtons(toolbarButtons);

//       toolbarService.createButtonSection('primary', [
//         'WindowLevel',
//         'Pan',
//         'Zoom',
//         'TrackballRotate',
//         'Capture',
//         'Layout',
//         'Crosshairs',
//         'MoreTools',
//       ]);

//     },

//     onModeExit: ({ servicesManager }) => {
//       const {
//         uiDialogService,
//         uiModalService,
//         toolGroupService,
//         segmentationService,
//         cornerstoneViewportService,
//         syncGroupService,
//       } = servicesManager.services;

//       uiDialogService.dismissAll();
//       uiModalService.hide();
//       toolGroupService.destroy();
//       segmentationService.destroy();
//       cornerstoneViewportService.destroy();
//       syncGroupService.destroy();
//     },

//     validationTags: {
//       study: [],
//       series: [],
//     },

//     isValidMode: ({ modalities }) => ({ valid: true }),

//     routes: [
//       {
//         path: 'mammo',
//         layoutTemplate: () => ({
//           id: ohif.layout,
//           props: {
//             leftPanels: [ohif.leftPanel],
//             rightPanels: [ohif.rightPanel],
//             viewports: [
//               {
//                 namespace: cornerstone.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: rtViewport,
//                 displaySetsToDisplay: [ohif.rtHandler],
//               },
//               {
//                 namespace: srViewport,
//                 displaySetsToDisplay: [ohif.srHandler],
//               },
//               {
//                 namespace: pdfViewport,
//                 displaySetsToDisplay: [ohif.pdfHandler],
//               },
//             ],
//           },
//         }),
//       },
//     ],

//     extensions: extensionDependencies,
//     sopClassHandlers: [ohif.sopClassHandler, ohif.rtHandler , ohif.pdfHandler, ohif.srHandler],
//     hotkeys: [...hotkeys.defaults.hotkeyBindings],
//   };
// }

// const mode = {
//   id,
//   modeFactory,
//   extensionDependencies,
// };

// export default mode;



// import { hotkeys } from '@ohif/core';
// import { id } from './id';
// import toolbarButtons from './toolbarButtons.js';

// const ohif = {
//   layout: '@ohif/extension-default.layoutTemplateModule.viewerLayout',
//   sopClassHandler: '@ohif/extension-default.sopClassHandlerModule.stack',
//   rtHandler: '@ohif/extension-cornerstone-dicom-rt.sopClassHandlerModule.dicom-rt',
//   pdfHandler: '@ohif/extension-dicom-pdf.sopClassHandlerModule.dicom-pdf',
//   srHandler: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr',
//   leftPanel: '@ohif/extension-default.panelModule.seriesList',
//   rightPanel: 'mammo.panelModule.PredictPanel', // ✅ your custom right panel
// };

// const cornerstone = {
//   viewport: '@ohif/extension-cornerstone.viewportModule.cornerstone',
// };

// const extensionDependencies = {
//   '@ohif/extension-default': '^3.0.0',
//   '@ohif/extension-cornerstone': '^3.0.0',
//   '@ohif/extension-measurement-tracking': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-sr': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-seg': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-pmap': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-rt': '^3.0.0',
//   '@ohif/extension-dicom-pdf': '^3.0.1',
//   '@ohif/extension-dicom-video': '^3.0.1',
//   mammo: '^0.0.1', // ✅ matches your extension name
// };

// function modeFactory({ modeConfiguration }) {
//   return {
//     id,
//     routeName: 'mammo',
//     displayName: 'Mammogram Mode',

//     onModeEnter: ({ servicesManager }) => {
//       const { measurementService, toolbarService } = servicesManager.services;

//       measurementService.clearMeasurements();

//       // Register toolbar buttons
//       toolbarService.addButtons(toolbarButtons);

//       toolbarService.createButtonSection('primary', [
//         'WindowLevel',
//         'Pan',
//         'Zoom',
//         'TrackballRotate',
//         'Capture',
//         'Layout',
//         'Crosshairs',
//         'MoreTools',
//       ]);
//     },

//     onModeExit: ({ servicesManager }) => {
//       const {
//         uiDialogService,
//         uiModalService,
//         toolGroupService,
//         segmentationService,
//         cornerstoneViewportService,
//         syncGroupService,
//       } = servicesManager.services;

//       uiDialogService.dismissAll();
//       uiModalService.hide();
//       toolGroupService.destroy();
//       segmentationService.destroy();
//       cornerstoneViewportService.destroy();
//       syncGroupService.destroy();
//     },

//     validationTags: {
//       study: [],
//       series: [],
//     },

//     isValidMode: ({ modalities }) => ({ valid: true }),

//     routes: [
//       {
//         path: 'mammo',
//         layoutTemplate: () => ({
//           id: ohif.layout,
//           props: {
//             leftPanels: [ohif.leftPanel],
//             rightPanels: [ohif.rightPanel],
//             viewports: [
//               {
//                 namespace: cornerstone.viewport,
//                 displaySetsToDisplay: [
//                   ohif.pdfHandler,
//                   ohif.srHandler,
//                   ohif.rtHandler,
//                   ohif.sopClassHandler,
//                 ],
//               },
//             ],
//           },
//         }),
//       },
//     ],

//     extensions: extensionDependencies,

//     // IMPORTANT: Order handlers from most specific to generic
//     sopClassHandlers: [
//       ohif.pdfHandler,
//       ohif.srHandler,
//       ohif.rtHandler,
//       ohif.sopClassHandler,
//     ],

//     hotkeys: [...hotkeys.defaults.hotkeyBindings],
//   };
// }

// const mode = {
//   id,
//   modeFactory,
//   extensionDependencies,
// };

// export default mode;



// import { id } from './id';
// import { hotkeys } from '@ohif/core';
// import toolbarButtons from './toolbarButtons';

// const ohif = {
//   layout: '@ohif/extension-default.layoutTemplateModule.viewerLayout',
//   sopClassHandler: '@ohif/extension-default.sopClassHandlerModule.stack',
//   rtHandler: '@ohif/extension-cornerstone-dicom-rt.sopClassHandlerModule.dicom-rt',
//   pdfHandler: '@ohif/extension-dicom-pdf.sopClassHandlerModule.dicom-pdf',
//   srHandler: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr',

//   leftPanel: '@ohif/extension-default.panelModule.seriesList',
//   rightPanel: 'mammo.panelModule.PredictPanel',
// };

// const cornerstone = {
//   viewport: '@ohif/extension-cornerstone.viewportModule.cornerstone',
// };

// const rtViewport = '@ohif/extension-cornerstone-dicom-rt.viewportModule.dicom-rt';
// const srViewport = '@ohif/extension-cornerstone-dicom-sr.viewportModule.dicom-sr';
// const pdfViewport = '@ohif/extension-dicom-pdf.viewportModule.dicom-pdf';

// const extensionDependencies = {
//   '@ohif/extension-default': '^3.0.0',
//   '@ohif/extension-cornerstone': '^3.0.0',
//   '@ohif/extension-measurement-tracking': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-sr': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-seg': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-pmap': '^3.0.0',
//   '@ohif/extension-cornerstone-dicom-rt': '^3.0.0',
//   '@ohif/extension-dicom-pdf': '^3.0.1',
//   '@ohif/extension-dicom-video': '^3.0.1',
//   mammo: '^0.0.1',
// };

// function modeFactory({ modeConfiguration }) {
//   return {
//     id,
//     routeName: 'mammo',
//     displayName: 'Mammogram Mode',

//     onModeEnter: ({ servicesManager }) => {
//       const { measurementService, toolbarService } = servicesManager.services;

//       measurementService.clearMeasurements();

//       toolbarService.addButtons(toolbarButtons);
//       toolbarService.createButtonSection('primary', [
//         'WindowLevel',
//         'Pan',
//         'Zoom',
//         'TrackballRotate',
//         'Capture',
//         'Layout',
//         'Crosshairs',
//         'MoreTools',
//       ]);
//     },

//     onModeExit: ({ servicesManager }) => {
//       const {
//         uiDialogService,
//         uiModalService,
//         toolGroupService,
//         segmentationService,
//         cornerstoneViewportService,
//         syncGroupService,
//       } = servicesManager.services;

//       uiDialogService.dismissAll();
//       uiModalService.hide();
//       toolGroupService.destroy();
//       segmentationService.destroy();
//       cornerstoneViewportService.destroy();
//       syncGroupService.destroy();
//     },

//     validationTags: {
//       study: [],
//       series: [],
//     },

//     isValidMode: ({ modalities }) => ({ valid: true }),

//     routes: [
//       {
//         path: 'mammo',
//         layoutTemplate: () => ({
//           id: ohif.layout,
//           props: {
//             leftPanels: [ohif.leftPanel],
//             rightPanels: [ohif.rightPanel],
//             viewports: [
//               {
//                 namespace: cornerstone.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: rtViewport,
//                 displaySetsToDisplay: [ohif.rtHandler],
//               },
//               {
//                 namespace: srViewport,
//                 displaySetsToDisplay: [ohif.srHandler],
//               },
//               {
//                 namespace: pdfViewport,
//                 displaySetsToDisplay: [ohif.pdfHandler],
//               },
//             ],
//           },
//         }),
//       },
//     ],

//     extensions: extensionDependencies,

//     // 👇 This is crucial for SC/SR/PDF to load
//     sopClassHandlers: [
//       ohif.sopClassHandler,
//       ohif.rtHandler,
//       ohif.srHandler,
//       ohif.pdfHandler,
//     ],

//     hotkeys: [...hotkeys.defaults.hotkeyBindings],
//   };
// }

// const mode = {
//   id,
//   modeFactory,
//   extensionDependencies,
// };

// export default mode;


import { hotkeys } from '@ohif/core';
import i18n from 'i18next';
import { id } from './id';
import toolbarButtons from './toolbarButtons';
// import toolbarButtons from '../basic-dev-mode/src/toolbarButtons.js';


const NON_IMAGE_MODALITIES = ['ECG', 'SM', 'RTSTRUCT' , 'CT' , 'MR'];

const ohif = {
  layout: '@ohif/extension-default.layoutTemplateModule.viewerLayout',
  sopClassHandler: '@ohif/extension-default.sopClassHandlerModule.stack',
  thumbnailList: '@ohif/extension-default.panelModule.seriesList',
  wsiSopClassHandler:
    '@ohif/extension-cornerstone.sopClassHandlerModule.DicomMicroscopySopClassHandler',
};

const tracked = {
  measurements: '@ohif/extension-measurement-tracking.panelModule.trackedMeasurements',
  thumbnailList: '@ohif/extension-measurement-tracking.panelModule.seriesList',
  viewport: '@ohif/extension-measurement-tracking.viewportModule.cornerstone-tracked',
};

const dicomsr = {
  sopClassHandler: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr',
  sopClassHandler3D: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr-3d',
  viewport: '@ohif/extension-cornerstone-dicom-sr.viewportModule.dicom-sr',
};

const dicomvideo = {
  sopClassHandler: '@ohif/extension-dicom-video.sopClassHandlerModule.dicom-video',
  viewport: '@ohif/extension-dicom-video.viewportModule.dicom-video',
};

const dicompdf = {
  sopClassHandler: '@ohif/extension-dicom-pdf.sopClassHandlerModule.dicom-pdf',
  viewport: '@ohif/extension-dicom-pdf.viewportModule.dicom-pdf',
};

const dicomSeg = {
  sopClassHandler: '@ohif/extension-cornerstone-dicom-seg.sopClassHandlerModule.dicom-seg',
  viewport: '@ohif/extension-cornerstone-dicom-seg.viewportModule.dicom-seg',
};

const dicomPmap = {
  sopClassHandler: '@ohif/extension-cornerstone-dicom-pmap.sopClassHandlerModule.dicom-pmap',
  viewport: '@ohif/extension-cornerstone-dicom-pmap.viewportModule.dicom-pmap',
};

const dicomRT = {
  viewport: '@ohif/extension-cornerstone-dicom-rt.viewportModule.dicom-rt',
  sopClassHandler: '@ohif/extension-cornerstone-dicom-rt.sopClassHandlerModule.dicom-rt',
};

const extensionDependencies = {
  '@ohif/extension-default': '^3.0.0',
  '@ohif/extension-cornerstone': '^3.0.0',
  '@ohif/extension-measurement-tracking': '^3.0.0',
  '@ohif/extension-cornerstone-dicom-sr': '^3.0.0',
  '@ohif/extension-cornerstone-dicom-seg': '^3.0.0',
  '@ohif/extension-cornerstone-dicom-pmap': '^3.0.0',
  '@ohif/extension-cornerstone-dicom-rt': '^3.0.0',
  '@ohif/extension-dicom-pdf': '^3.0.1',
  '@ohif/extension-dicom-video': '^3.0.1',
  mammo: '^0.0.1',
};

function modeFactory({ modeConfiguration }) {
  return {
    id,
    routeName: 'mammo', // Ensure consistency with your route
    displayName: i18n.t('Modes:Mammogram Mode') || 'Mammogram Mode',

    onModeEnter({ servicesManager }) {
      const { measurementService, toolbarService } = servicesManager.services;

      measurementService.clearMeasurements();

      toolbarService.addButtons(toolbarButtons);
      toolbarService.createButtonSection('primary', [
        'WindowLevel',
        'Pan',
        'Zoom',
        'TrackballRotate',
        'Capture',
        'Layout',
        'Crosshairs',
        'MoreTools',
      ]);
    },

    onModeExit({ servicesManager }) {
      const {
        toolGroupService,
        syncGroupService,
        cornerstoneViewportService,
        uiDialogService,
        uiModalService,
      } = servicesManager.services;

      uiDialogService.dismissAll();
      uiModalService.hide();
      toolGroupService.destroy();
      syncGroupService.destroy();
      cornerstoneViewportService.destroy();
    },

    validationTags: {
      study: [],
      series: [],
    },

    isValidMode({ modalities }) {
      const modalitiesList = modalities.split('\\');
      return {
        valid: !!modalitiesList.find(modality => !NON_IMAGE_MODALITIES.includes(modality)),
        description:
          'The mode does not support studies that ONLY include the following modalities: SM, ECG, SEG, RTSTRUCT',
      };
    },

    routes: [
      {
        path: 'mammo',
        layoutTemplate: () => ({
          id: ohif.layout,
          props: {
            leftPanels: [tracked.thumbnailList],
            rightPanels: ['mammo.panelModule.PredictPanel'], // custom right panel
            rightPanelClosed: false,
            viewports: [
              {
                namespace: tracked.viewport,
                displaySetsToDisplay: [ohif.sopClassHandler],
              },
              {
                namespace: tracked.viewport,
                displaySetsToDisplay: [ohif.sopClassHandler],
              },
              {
                namespace: tracked.viewport,
                displaySetsToDisplay: [ohif.sopClassHandler],
              },
              {
                namespace: tracked.viewport,
                displaySetsToDisplay: [ohif.sopClassHandler],
              },
              {
                namespace: dicomsr.viewport,
                displaySetsToDisplay: [dicomsr.sopClassHandler],
              },
              {
                namespace: dicompdf.viewport,
                displaySetsToDisplay: [dicompdf.sopClassHandler],
              },
              {
                namespace: dicomSeg.viewport,
                displaySetsToDisplay: [dicomSeg.sopClassHandler],
              },
              {
                namespace: dicomPmap.viewport,
                displaySetsToDisplay: [dicomPmap.sopClassHandler],
              },
              {
                namespace: dicomRT.viewport,
                displaySetsToDisplay: [dicomRT.sopClassHandler],
              },
            ],
          },
        }),
      },
    ],


    extensions: extensionDependencies,
    hangingProtocol: 'default',

    sopClassHandlers: [
      dicomvideo.sopClassHandler,
      dicomSeg.sopClassHandler,
      dicomPmap.sopClassHandler,
      ohif.sopClassHandler,
      ohif.wsiSopClassHandler,
      dicompdf.sopClassHandler,
      dicomsr.sopClassHandler3D,
      dicomsr.sopClassHandler,
      dicomRT.sopClassHandler,
    ],

    hotkeys: [...hotkeys.defaults.hotkeyBindings],
    ...modeConfiguration,
  };
}

const mode = {
  id,
  modeFactory,
  extensionDependencies,
};

export default mode;



