

// import { hotkeys } from '@ohif/core';
// import i18n from 'i18next';
// import { id } from './id';
// import toolbarButtons from './toolbarButtons';
// import defaultHangingProtocol from './defaultHangingProtocol';

// // import toolbarButtons from '../basic-dev-mode/src/toolbarButtons.js';


// const NON_IMAGE_MODALITIES = ['ECG', 'SM', 'RTSTRUCT' , 'CT' , 'MR'];

// const ohif = {
//   layout: '@ohif/extension-default.layoutTemplateModule.viewerLayout',
//   sopClassHandler: '@ohif/extension-default.sopClassHandlerModule.stack',
//   thumbnailList: '@ohif/extension-default.panelModule.seriesList',
//   wsiSopClassHandler:
//     '@ohif/extension-cornerstone.sopClassHandlerModule.DicomMicroscopySopClassHandler',
// };

// const tracked = {
//   measurements: '@ohif/extension-measurement-tracking.panelModule.trackedMeasurements',
//   thumbnailList: '@ohif/extension-measurement-tracking.panelModule.seriesList',
//   viewport: '@ohif/extension-measurement-tracking.viewportModule.cornerstone-tracked',
// };

// const dicomsr = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr',
//   sopClassHandler3D: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr-3d',
//   viewport: '@ohif/extension-cornerstone-dicom-sr.viewportModule.dicom-sr',
// };

// const dicomvideo = {
//   sopClassHandler: '@ohif/extension-dicom-video.sopClassHandlerModule.dicom-video',
//   viewport: '@ohif/extension-dicom-video.viewportModule.dicom-video',
// };

// const dicompdf = {
//   sopClassHandler: '@ohif/extension-dicom-pdf.sopClassHandlerModule.dicom-pdf',
//   viewport: '@ohif/extension-dicom-pdf.viewportModule.dicom-pdf',
// };

// const dicomSeg = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-seg.sopClassHandlerModule.dicom-seg',
//   viewport: '@ohif/extension-cornerstone-dicom-seg.viewportModule.dicom-seg',
// };

// const dicomPmap = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-pmap.sopClassHandlerModule.dicom-pmap',
//   viewport: '@ohif/extension-cornerstone-dicom-pmap.viewportModule.dicom-pmap',
// };

// const dicomRT = {
//   viewport: '@ohif/extension-cornerstone-dicom-rt.viewportModule.dicom-rt',
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-rt.sopClassHandlerModule.dicom-rt',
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
//   mammo: '^0.0.1',
// };

// function modeFactory({ modeConfiguration }) {
//   return {
//     id,
//     routeName: 'mammo', // Ensure consistency with your route
//     displayName: i18n.t('Modes:Mammogram Mode') || 'Mammogram Mode',

//     onModeEnter({ servicesManager }) {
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

//     onModeExit({ servicesManager }) {
//       const {
//         toolGroupService,
//         syncGroupService,
//         cornerstoneViewportService,
//         uiDialogService,
//         uiModalService,
//       } = servicesManager.services;

//       uiDialogService.dismissAll();
//       uiModalService.hide();
//       toolGroupService.destroy();
//       syncGroupService.destroy();
//       cornerstoneViewportService.destroy();
//     },

//     validationTags: {
//       study: [],
//       series: [],
//     },

//     isValidMode({ modalities }) {
//       const modalitiesList = modalities.split('\\');
//       return {
//         valid: !!modalitiesList.find(modality => !NON_IMAGE_MODALITIES.includes(modality)),
//         description:
//           'The mode does not support studies that ONLY include the following modalities: SM, ECG, SEG, RTSTRUCT',
//       };
//     },

//     routes: [
//       {
//         path: 'mammo',
//         layoutTemplate: () => ({
//           id: ohif.layout,
//           props: {
//             leftPanels: [tracked.thumbnailList],
//             rightPanels: ['mammo.panelModule.PredictPanel'], // custom right panel
//             rightPanelClosed: false,
//             viewports: [
//               {
//                 namespace: tracked.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: tracked.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: tracked.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: tracked.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: dicomsr.viewport,
//                 displaySetsToDisplay: [dicomsr.sopClassHandler],
//               },
//               {
//                 namespace: dicompdf.viewport,
//                 displaySetsToDisplay: [dicompdf.sopClassHandler],
//               },
//               {
//                 namespace: dicomSeg.viewport,
//                 displaySetsToDisplay: [dicomSeg.sopClassHandler],
//               },
//               {
//                 namespace: dicomPmap.viewport,
//                 displaySetsToDisplay: [dicomPmap.sopClassHandler],
//               },
//               {
//                 namespace: dicomRT.viewport,
//                 displaySetsToDisplay: [dicomRT.sopClassHandler],
//               },
//             ],
//           },
//         }),
//       },
//     ],


//     extensions: extensionDependencies,
//     // hangingProtocol: 'default',
//     hangingProtocol: 'default',

//     sopClassHandlers: [
//       dicomvideo.sopClassHandler,
//       dicomSeg.sopClassHandler,
//       dicomPmap.sopClassHandler,
//       ohif.sopClassHandler,
//       ohif.wsiSopClassHandler,
//       dicompdf.sopClassHandler,
//       dicomsr.sopClassHandler3D,
//       dicomsr.sopClassHandler,
//       dicomRT.sopClassHandler,
//     ],

//     hotkeys: [...hotkeys.defaults.hotkeyBindings],
//     ...modeConfiguration,
//   };
// }

// const mode = {
//   id,
//   modeFactory,
//   extensionDependencies,
// };

// export default mode;

// import { hotkeys } from '@ohif/core';
// import i18n from 'i18next';
// import { id } from './id';
// import toolbarButtons from './toolbarButtons';
// import defaultHangingProtocol from './defaultHangingProtocol'; // ✅ custom protocol

// const NON_IMAGE_MODALITIES = ['ECG', 'SM', 'RTSTRUCT', 'CT', 'MR'];

// const ohif = {
//   layout: '@ohif/extension-default.layoutTemplateModule.viewerLayout',
//   sopClassHandler: '@ohif/extension-default.sopClassHandlerModule.stack',
//   thumbnailList: '@ohif/extension-default.panelModule.seriesList',
//   wsiSopClassHandler:
//     '@ohif/extension-cornerstone.sopClassHandlerModule.DicomMicroscopySopClassHandler',
// };

// const tracked = {
//   measurements: '@ohif/extension-measurement-tracking.panelModule.trackedMeasurements',
//   thumbnailList: '@ohif/extension-measurement-tracking.panelModule.seriesList',
//   viewport: '@ohif/extension-measurement-tracking.viewportModule.cornerstone-tracked',
// };

// const dicomsr = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr',
//   sopClassHandler3D: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr-3d',
//   viewport: '@ohif/extension-cornerstone-dicom-sr.viewportModule.dicom-sr',
// };

// const dicomvideo = {
//   sopClassHandler: '@ohif/extension-dicom-video.sopClassHandlerModule.dicom-video',
//   viewport: '@ohif/extension-dicom-video.viewportModule.dicom-video',
// };

// const dicompdf = {
//   sopClassHandler: '@ohif/extension-dicom-pdf.sopClassHandlerModule.dicom-pdf',
//   viewport: '@ohif/extension-dicom-pdf.viewportModule.dicom-pdf',
// };

// const dicomSeg = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-seg.sopClassHandlerModule.dicom-seg',
//   viewport: '@ohif/extension-cornerstone-dicom-seg.viewportModule.dicom-seg',
// };

// const dicomPmap = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-pmap.sopClassHandlerModule.dicom-pmap',
//   viewport: '@ohif/extension-cornerstone-dicom-pmap.viewportModule.dicom-pmap',
// };

// const dicomRT = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-rt.sopClassHandlerModule.dicom-rt',
//   viewport: '@ohif/extension-cornerstone-dicom-rt.viewportModule.dicom-rt',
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
//   mammo: '^0.0.1',
// };

// function modeFactory({ modeConfiguration }) {
//   return {
//     id,
//     routeName: 'mammo',
//     displayName: i18n.t('Modes:Mammogram Mode') || 'Mammogram Mode',

//     // onModeEnter({ servicesManager }) {
//     //   const { measurementService, toolbarService , uiNotificationService } = servicesManager.services;
//     //     // --- ✅ Patch the notification service to filter out "false" messages ---
//     //   const originalShow = uiNotificationService.show;
//     //   uiNotificationService.show = ({ title, message, type }) => {
//     //     if (message === 'false') {
//     //       console.debug('Filtered out harmless error message');
//     //       return;
//     //     }
//     //     originalShow({ 
//     //       title, 
//     //       message: message || 'Unexpected error', // fallback
//     //       type 
//     //     });
//     //   };

      

//     //   measurementService.clearMeasurements();
      

//     //   toolbarService.addButtons(toolbarButtons);
//     //   toolbarService.createButtonSection('primary', [
//     //     'WindowLevel',
//     //     'Pan',
//     //     'Zoom',
//     //     'TrackballRotate',
//     //     'Capture',
//     //     'Layout',
//     //     'Crosshairs',
//     //     'MoreTools',
//     //   ]);
//     // },
//     onModeEnter({ servicesManager }) {
//       const { measurementService, toolbarService, uiNotificationService } = servicesManager.services;

//       measurementService.clearMeasurements();

//       // --- ✅ Patch the notification service ---
//       const originalShow = uiNotificationService.show.bind(uiNotificationService);
//       uiNotificationService.show = (options = {}) => {
//         const { title, message, type } = options;
//         if (message === 'false' || message === undefined) {
//           console.debug('Filtered out harmless OHIF error (show)');
//           return;
//         }
//         originalShow({
//           title,
//           message: message || 'Unexpected error',
//           type,
//         });
//       };

//       if (uiNotificationService.error) {
//         const originalError = uiNotificationService.error.bind(uiNotificationService);
//         uiNotificationService.error = (err, options = {}) => {
//           const msg = err?.message || options?.message;
//           if (msg === 'false' || msg === undefined) {
//             console.debug('Filtered out harmless OHIF error (error)');
//             return;
//           }
//           originalError(err, {
//             ...options,
//             message: msg || 'Unexpected error',
//           });
//         };
//       }
//       // ------------------------------------------------------------------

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



//     onModeExit({ servicesManager }) {
//       const {
//         toolGroupService,
//         syncGroupService,
//         cornerstoneViewportService,
//         uiDialogService,
//         uiModalService,
//       } = servicesManager.services;

//       uiDialogService.dismissAll();
//       uiModalService.hide();
//       toolGroupService.destroy();
//       syncGroupService.destroy();
//       cornerstoneViewportService.destroy();
//     },

//     validationTags: {
//       study: [],
//       series: [],
//     },

//     isValidMode({ modalities }) {
//       const modalitiesList = modalities.split('\\');
//       return {
//         valid: !!modalitiesList.find(modality => !NON_IMAGE_MODALITIES.includes(modality)),
//         description:
//           'The mode does not support studies that ONLY include the following modalities: SM, ECG, SEG, RTSTRUCT',
//       };
//     },

//     routes: [
//       {
//         path: 'mammo',
//         layoutTemplate: () => ({
//           id: ohif.layout,
//           props: {
//             leftPanels: [tracked.thumbnailList],
//             rightPanels: ['mammo.panelModule.PredictPanel'], // custom right panel
//             rightPanelClosed: false,
//             viewports: [
//               {
//                 namespace: tracked.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: tracked.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: tracked.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: tracked.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               {
//                 namespace: dicomsr.viewport,
//                 displaySetsToDisplay: [dicomsr.sopClassHandler],
//               },
//               {
//                 namespace: dicompdf.viewport,
//                 displaySetsToDisplay: [dicompdf.sopClassHandler],
//               },
//               {
//                 namespace: dicomSeg.viewport,
//                 displaySetsToDisplay: [dicomSeg.sopClassHandler],
//               },
//               {
//                 namespace: dicomPmap.viewport,
//                 displaySetsToDisplay: [dicomPmap.sopClassHandler],
//               },
//               {
//                 namespace: dicomRT.viewport,
//                 displaySetsToDisplay: [dicomRT.sopClassHandler],
//               },
//             ],
//           },
//         }),
//       },
//     ],

//     extensions: extensionDependencies,

//     // ✅ Active protocol ID to apply by default
//     hangingProtocol: 'default',

//     // ✅ Register the protocol definitions
//     hangingProtocols: defaultHangingProtocol,

//     sopClassHandlers: [
//       dicomvideo.sopClassHandler,
//       dicomSeg.sopClassHandler,
//       dicomPmap.sopClassHandler,
//       ohif.sopClassHandler,
//       ohif.wsiSopClassHandler,
//       dicompdf.sopClassHandler,
//       dicomsr.sopClassHandler3D,
//       dicomsr.sopClassHandler,
//       dicomRT.sopClassHandler,
//     ],

//     hotkeys: [...hotkeys.defaults.hotkeyBindings],
//     ...modeConfiguration,
//   };
// }

// const mode = {
//   id,
//   modeFactory,
//   extensionDependencies,
// };

// export default mode;



// import { hotkeys } from '@ohif/core';
// import i18n from 'i18next';
// import { id } from './id';
// import toolbarButtons from './toolbarButtons';
// import defaultHangingProtocol from './defaultHangingProtocol';

// const NON_IMAGE_MODALITIES = ['ECG', 'SM', 'RTSTRUCT', 'CT', 'MR'];

// const ohif = {
//   layout: '@ohif/extension-default.layoutTemplateModule.viewerLayout',
//   sopClassHandler: '@ohif/extension-default.sopClassHandlerModule.stack',
//   thumbnailList: '@ohif/extension-default.panelModule.seriesList',
//   wsiSopClassHandler:
//     '@ohif/extension-cornerstone.sopClassHandlerModule.DicomMicroscopySopClassHandler',
// };

// const tracked = {
//   measurements: '@ohif/extension-measurement-tracking.panelModule.trackedMeasurements',
//   thumbnailList: '@ohif/extension-measurement-tracking.panelModule.seriesList',
//   viewport: '@ohif/extension-measurement-tracking.viewportModule.cornerstone-tracked',
// };

// const dicomsr = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr',
//   sopClassHandler3D: '@ohif/extension-cornerstone-dicom-sr.sopClassHandlerModule.dicom-sr-3d',
//   viewport: '@ohif/extension-cornerstone-dicom-sr.viewportModule.dicom-sr',
// };

// const dicomvideo = {
//   sopClassHandler: '@ohif/extension-dicom-video.sopClassHandlerModule.dicom-video',
//   viewport: '@ohif/extension-dicom-video.viewportModule.dicom-video',
// };

// const dicompdf = {
//   sopClassHandler: '@ohif/extension-dicom-pdf.sopClassHandlerModule.dicom-pdf',
//   viewport: '@ohif/extension-dicom-pdf.viewportModule.dicom-pdf',
// };

// const dicomSeg = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-seg.sopClassHandlerModule.dicom-seg',
//   viewport: '@ohif/extension-cornerstone-dicom-seg.viewportModule.dicom-seg',
// };

// const dicomPmap = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-pmap.sopClassHandlerModule.dicom-pmap',
//   viewport: '@ohif/extension-cornerstone-dicom-pmap.viewportModule.dicom-pmap',
// };

// const dicomRT = {
//   sopClassHandler: '@ohif/extension-cornerstone-dicom-rt.sopClassHandlerModule.dicom-rt',
//   viewport: '@ohif/extension-cornerstone-dicom-rt.viewportModule.dicom-rt',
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
//   mammo: '^0.0.1',
// };

// function modeFactory({ modeConfiguration }) {
//   return {
//     id,
//     routeName: 'mammo',
//     displayName: i18n.t('Modes:Mammogram Mode') || 'Mammogram Mode',

//     onModeEnter({ servicesManager }) {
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

//     onModeExit({ servicesManager }) {
//       const {
//         toolGroupService,
//         syncGroupService,
//         cornerstoneViewportService,
//         uiDialogService,
//         uiModalService,
//       } = servicesManager.services;

//       uiDialogService.dismissAll();
//       uiModalService.hide();
//       toolGroupService.destroy();
//       syncGroupService.destroy();
//       cornerstoneViewportService.destroy();
//     },

//     validationTags: { study: [], series: [] },

//     isValidMode({ modalities }) {
//       const modalitiesList = (modalities || '').split('\\');
//       return {
//         valid: !!modalitiesList.find(m => !NON_IMAGE_MODALITIES.includes(m)),
//         description:
//           'The mode does not support studies that ONLY include the following modalities: SM, ECG, SEG, RTSTRUCT',
//       };
//     },

//     routes: [
//       {
//         path: 'mammo',
//         layoutTemplate: () => ({
//           id: ohif.layout,
//           props: {
//             leftPanels: [tracked.thumbnailList],
//             rightPanels: ['mammo.panelModule.PredictPanel'],
//             rightPanelClosed: false,
//             // Start with a single tracked viewport; users can add layouts later.
//             viewports: [
//               {
//                 namespace: tracked.viewport,
//                 displaySetsToDisplay: [ohif.sopClassHandler],
//               },
//               // Add these back if you truly need them at load time:
//               // { namespace: dicomsr.viewport,  displaySetsToDisplay: [dicomsr.sopClassHandler] },
//               // { namespace: dicompdf.viewport, displaySetsToDisplay: [dicompdf.sopClassHandler] },
//               // { namespace: dicomSeg.viewport, displaySetsToDisplay: [dicomSeg.sopClassHandler] },
//               // { namespace: dicomPmap.viewport, displaySetsToDisplay: [dicomPmap.sopClassHandler] },
//               // { namespace: dicomRT.viewport,  displaySetsToDisplay: [dicomRT.sopClassHandler]  },
//             ],
//           },
//         }),
//       },
//     ],

//     extensions: extensionDependencies,

//     // Apply your fallback HP, and register the definitions
//     hangingProtocol: 'default',
//     hangingProtocols: defaultHangingProtocol,

//     // Order: specific → generic; keep stack last
//     sopClassHandlers: [
//       dicomvideo.sopClassHandler,
//       dicomSeg.sopClassHandler,
//       dicomPmap.sopClassHandler,
//       dicompdf.sopClassHandler,
//       dicomsr.sopClassHandler3D,
//       dicomsr.sopClassHandler,
//       dicomRT.sopClassHandler,
//       ohif.wsiSopClassHandler,
//       ohif.sopClassHandler,
//     ],

//     hotkeys: [...hotkeys.defaults.hotkeyBindings],
//     ...modeConfiguration,
//   };
// }

// const mode = { id, modeFactory, extensionDependencies };
// export default mode;



import { hotkeys } from '@ohif/core';
import i18n from 'i18next';
import { id } from './id';
import toolbarButtons from './toolbarButtons';
import defaultHangingProtocol from './defaultHangingProtocol';

const NON_IMAGE_MODALITIES = ['ECG', 'SM', 'RTSTRUCT', 'CT', 'MR'];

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
  sopClassHandler: '@ohif/extension-cornerstone-dicom-rt.sopClassHandlerModule.dicom-rt',
  viewport: '@ohif/extension-cornerstone-dicom-rt.viewportModule.dicom-rt',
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
    routeName: 'mammo',
    displayName: i18n.t('Modes:Mammogram Mode') || 'Mammogram Mode',

    onModeEnter({ servicesManager }) {
      const {
        measurementService,
        toolbarService,
        uiNotificationService,
      } = servicesManager.services;

      // --- SAFE: filter bogus "false" toasts + short one-time mute (no subscribe) ---
      if (uiNotificationService && !uiNotificationService.__mammoPatchedOnce) {
        const origShow  = uiNotificationService.show?.bind(uiNotificationService);
        const origError = typeof uiNotificationService.error === 'function'
          ? uiNotificationService.error.bind(uiNotificationService)
          : null;

        const shouldDrop = msg => msg === false || msg === 'false' || msg === undefined;
        const muted = () => Date.now() < (uiNotificationService.__mutedUntil || 0);

        uiNotificationService.show = (opts = {}) => {
          if ((opts?.type === 'error' && muted()) || shouldDrop(opts?.message)) return;
          return origShow?.(opts);
        };

        if (origError) {
          uiNotificationService.error = (err, options = {}) => {
            const msg = err?.message ?? options?.message;
            if (muted() || shouldDrop(msg)) return;
            return origError(err, { ...options, message: msg || 'Unexpected error' });
          };
        }

        // mute error toasts briefly after entering the mode (covers first swap)
        uiNotificationService.__mutedUntil = Date.now() + 1500;
        setTimeout(() => { uiNotificationService.__mutedUntil = 0; }, 1800);

        uiNotificationService.__mammoPatchedOnce = true;
      }
      // ---------------------------------------------------------------------------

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

    validationTags: { study: [], series: [] },

    isValidMode({ modalities }) {
      const modalitiesList = (modalities || '').split('\\');
      return {
        valid: !!modalitiesList.find(m => !NON_IMAGE_MODALITIES.includes(m)),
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
            rightPanels: ['mammo.panelModule.PredictPanel'],
            rightPanelClosed: false,
            viewports: [
              { namespace: tracked.viewport, displaySetsToDisplay: [ohif.sopClassHandler] },
              // Uncomment any of these if you truly need them at load time:
              // { namespace: dicomsr.viewport,  displaySetsToDisplay: [dicomsr.sopClassHandler] },
              // { namespace: dicompdf.viewport, displaySetsToDisplay: [dicompdf.sopClassHandler] },
              // { namespace: dicomSeg.viewport, displaySetsToDisplay: [dicomSeg.sopClassHandler] },
              // { namespace: dicomPmap.viewport, displaySetsToDisplay: [dicomPmap.sopClassHandler] },
              // { namespace: dicomRT.viewport,  displaySetsToDisplay: [dicomRT.sopClassHandler]  },
            ],
          },
        }),
      },
    ],

    extensions: extensionDependencies,

    hangingProtocol: 'default',
    hangingProtocols: defaultHangingProtocol,

    sopClassHandlers: [
      dicomvideo.sopClassHandler,
      dicomSeg.sopClassHandler,
      dicomPmap.sopClassHandler,
      dicompdf.sopClassHandler,
      dicomsr.sopClassHandler3D,
      dicomsr.sopClassHandler,
      dicomRT.sopClassHandler,
      ohif.wsiSopClassHandler,
      ohif.sopClassHandler,
    ],

    hotkeys: [...hotkeys.defaults.hotkeyBindings],
    ...modeConfiguration,
  };
}

const mode = { id, modeFactory, extensionDependencies };
export default mode;
