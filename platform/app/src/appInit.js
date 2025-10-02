// import {
//   CommandsManager,
//   ExtensionManager,
//   ServicesManager,
//   ServiceProvidersManager,
//   HotkeysManager,
//   UINotificationService,
//   UIModalService,
//   UIDialogService,
//   UIViewportDialogService,
//   MeasurementService,
//   DisplaySetService,
//   ToolbarService,
//   ViewportGridService,
//   HangingProtocolService,
//   CineService,
//   UserAuthenticationService,
//   errorHandler,
//   CustomizationService,
//   PanelService,
//   WorkflowStepsService,
//   StudyPrefetcherService,
//   // utils,
// } from '@ohif/core';

// import loadModules, { loadModule as peerImport } from './pluginImports';

// /**
//  * @param {object|func} appConfigOrFunc - application configuration, or a function that returns application configuration
//  * @param {object[]} defaultExtensions - array of extension objects
//  */
// async function appInit(appConfigOrFunc, defaultExtensions, defaultModes) {
//   const commandsManagerConfig = {
//     getAppState: () => {},
//   };

//   const commandsManager = new CommandsManager(commandsManagerConfig);
//   const servicesManager = new ServicesManager(commandsManager);
//   const serviceProvidersManager = new ServiceProvidersManager();
//   const hotkeysManager = new HotkeysManager(commandsManager, servicesManager);

//   const appConfig = {
//     ...(typeof appConfigOrFunc === 'function'
//       ? await appConfigOrFunc({ servicesManager, peerImport })
//       : appConfigOrFunc),
//   };
//   // Default the peer import function
//   appConfig.peerImport ||= peerImport;

//   const extensionManager = new ExtensionManager({
//     commandsManager,
//     servicesManager,
//     serviceProvidersManager,
//     hotkeysManager,
//     appConfig,
//   });

//   servicesManager.setExtensionManager(extensionManager);

//   servicesManager.registerServices([
//     UINotificationService.REGISTRATION,
//     UIModalService.REGISTRATION,
//     UIDialogService.REGISTRATION,
//     UIViewportDialogService.REGISTRATION,
//     MeasurementService.REGISTRATION,
//     DisplaySetService.REGISTRATION,
//     [CustomizationService.REGISTRATION, appConfig.customizationService],
//     ToolbarService.REGISTRATION,
//     ViewportGridService.REGISTRATION,
//     HangingProtocolService.REGISTRATION,
//     CineService.REGISTRATION,
//     UserAuthenticationService.REGISTRATION,
//     PanelService.REGISTRATION,
//     WorkflowStepsService.REGISTRATION,
//     [StudyPrefetcherService.REGISTRATION, appConfig.studyPrefetcher],
//   ]);

//   // Put this AFTER registerServices([...]); no subscribe anywhere.
//   {
//     const { uiNotificationService } = servicesManager.services || {};
//     if (uiNotificationService && !uiNotificationService.__bgPatchedOnce) {
//       const originals = {};
//       for (const k of Object.keys(uiNotificationService)) {
//         if (typeof uiNotificationService[k] === 'function') {
//           originals[k] = uiNotificationService[k].bind(uiNotificationService);
//         }
//       }

//       const shouldDropMsg = m => m === false || m === 'false' || m === undefined || m === null;
//       const cleanTitle = t =>
//         typeof t === 'string' && t.endsWith('.false') ? t.slice(0, -6) : t;
//       const muted = () => Date.now() < (uiNotificationService.__mutedUntil || 0);

//       // Normalize options object consistently
//       const normalize = (opts = {}) => {
//         const norm = { ...opts };
//         norm.title = cleanTitle(norm.title);
//         if (shouldDropMsg(norm.message)) delete norm.message; // avoid rendering "false"
//         return norm;
//       };

//       // Core show
//       if (originals.show) {
//         uiNotificationService.show = (opts = {}) => {
//           const o = normalize(opts);
//           if ((o?.type === 'error' && muted()) || shouldDropMsg(opts?.message)) return;
//           return originals.show(o);
//         };
//       }

//       // Core error
//       if (originals.error) {
//         uiNotificationService.error = (err, options = {}) => {
//           const msg = err?.message ?? options?.message;
//           if (muted() || shouldDropMsg(msg)) return;
//           return originals.error(err, { ...normalize(options), message: msg || 'Unexpected error' });
//         };
//       }

//       // Some builds call add() directly
//       if (originals.add) {
//         uiNotificationService.add = (opts = {}) => {
//           const o = normalize(opts);
//           if ((o?.type === 'error' && muted()) || shouldDropMsg(opts?.message)) return;
//           return originals.add(o);
//         };
//       }

//       // Ensure helpers go through show()
//       for (const name of ['info', 'success', 'warning']) {
//         if (originals[name]) {
//           uiNotificationService[name] = (message, options = {}) => {
//             const o = normalize({ ...options, message, type: name });
//             return uiNotificationService.show(o);
//           };
//         }
//       }

//       // brief, one-time mute at startup; covers the first swap hiccup
//       uiNotificationService.__mutedUntil = Date.now() + 1500;
//       setTimeout(() => { uiNotificationService.__mutedUntil = 0; }, 1800);

//       uiNotificationService.__bgPatchedOnce = true;
//       console.info('[appInit] notification hardening installed');
//     }
//   }


//   // ------------------------------------------------------------------------





//   errorHandler.getHTTPErrorHandler = () => {
//     if (typeof appConfig.httpErrorHandler === 'function') {
//       return appConfig.httpErrorHandler;
//     }
//   };

//   /**
//    * Example: [ext1, ext2, ext3]
//    * Example2: [[ext1, config], ext2, [ext3, config]]
//    */
//   const loadedExtensions = await loadModules([...defaultExtensions, ...appConfig.extensions]);
//   await extensionManager.registerExtensions(loadedExtensions, appConfig.dataSources);

//   // TODO: We no longer use `utils.addServer`
//   // TODO: We no longer init webWorkers at app level
//   // TODO: We no longer init the user Manager

//   if (!appConfig.modes) {
//     throw new Error('No modes are defined! Check your app-config.js');
//   }

//   const loadedModes = await loadModules([...(appConfig.modes || []), ...defaultModes]);

//   // This is the name for the loaded instance object
//   appConfig.loadedModes = [];
//   const modesById = new Set();
//   for (let i = 0; i < loadedModes.length; i++) {
//     let mode = loadedModes[i];
//     if (!mode) {
//       continue;
//     }
//     const { id } = mode;

//     if (mode.modeFactory) {
//       // If the appConfig contains configuration for this mode, use it.
//       const modeConfiguration =
//         appConfig.modesConfiguration && appConfig.modesConfiguration[id]
//           ? appConfig.modesConfiguration[id]
//           : {};

//       mode = await mode.modeFactory({ modeConfiguration, loadModules });
//     }

//     if (modesById.has(id)) {
//       continue;
//     }
//     // Prevent duplication
//     modesById.add(id);
//     if (!mode || typeof mode !== 'object') {
//       continue;
//     }
//     appConfig.loadedModes.push(mode);
//   }
//   // Hack alert - don't touch the original modes definition,
//   // but there are still dependencies on having the appConfig modes defined
//   appConfig.modes = appConfig.loadedModes;

//   return {
//     appConfig,
//     commandsManager,
//     extensionManager,
//     servicesManager,
//     serviceProvidersManager,
//     hotkeysManager,
//   };
// }

// export default appInit;

//______________________________________________________________________________________________

// import {
//   CommandsManager,
//   ExtensionManager,
//   ServicesManager,
//   ServiceProvidersManager,
//   HotkeysManager,
//   UINotificationService,
//   UIModalService,
//   UIDialogService,
//   UIViewportDialogService,
//   MeasurementService,
//   DisplaySetService,
//   ToolbarService,
//   ViewportGridService,
//   HangingProtocolService,
//   CineService,
//   UserAuthenticationService,
//   errorHandler,
//   CustomizationService,
//   PanelService,
//   WorkflowStepsService,
//   StudyPrefetcherService,
// } from '@ohif/core';

// import loadModules, { loadModule as peerImport } from './pluginImports';

// /**
//  * @param {object|func} appConfigOrFunc
//  * @param {object[]} defaultExtensions
//  * @param {object[]} defaultModes
//  */
// async function appInit(appConfigOrFunc, defaultExtensions, defaultModes) {
//   const commandsManagerConfig = { getAppState: () => {} };

//   const commandsManager = new CommandsManager(commandsManagerConfig);
//   const servicesManager = new ServicesManager(commandsManager);
//   const serviceProvidersManager = new ServiceProvidersManager();
//   const hotkeysManager = new HotkeysManager(commandsManager, servicesManager);

//   const appConfig = {
//     ...(typeof appConfigOrFunc === 'function'
//       ? await appConfigOrFunc({ servicesManager, peerImport })
//       : appConfigOrFunc),
//   };
//   appConfig.peerImport ||= peerImport;

//   const extensionManager = new ExtensionManager({
//     commandsManager,
//     servicesManager,
//     serviceProvidersManager,
//     hotkeysManager,
//     appConfig,
//   });

//   servicesManager.setExtensionManager(extensionManager);

//   servicesManager.registerServices([
//     UINotificationService.REGISTRATION,
//     UIModalService.REGISTRATION,
//     UIDialogService.REGISTRATION,
//     UIViewportDialogService.REGISTRATION,
//     MeasurementService.REGISTRATION,
//     DisplaySetService.REGISTRATION,
//     [CustomizationService.REGISTRATION, appConfig.customizationService],
//     ToolbarService.REGISTRATION,
//     ViewportGridService.REGISTRATION,
//     HangingProtocolService.REGISTRATION,
//     CineService.REGISTRATION,
//     UserAuthenticationService.REGISTRATION,
//     PanelService.REGISTRATION,
//     WorkflowStepsService.REGISTRATION,
//     [StudyPrefetcherService.REGISTRATION, appConfig.studyPrefetcher],
//   ]);

//   // -------- Notification hardening (no subscriptions) --------
//   {
//     const { uiNotificationService } = servicesManager.services || {};
//     if (uiNotificationService && !uiNotificationService.__bgPatchedOnce) {
//       const originals = {};
//       for (const k of Object.keys(uiNotificationService)) {
//         if (typeof uiNotificationService[k] === 'function') {
//           originals[k] = uiNotificationService[k].bind(uiNotificationService);
//         }
//       }

//       const shouldDropMsg = m =>
//         m === false || m === 'false' || m === undefined || m === null;

//       // Strip any trailing "...false", even if glued and/or followed by punctuation/spaces
//       // e.g., "Something went wrongfalse.", "Something went wrong false  "
//       const cleanTitle = t =>
//         typeof t === 'string' ? t.replace(/[.\s-]*false[.\s!,:;?\-]*$/i, '') : t;

//       const muted = () => Date.now() < (uiNotificationService.__mutedUntil || 0);

//       // Generic OHIF fallback text checker
//       const isGeneric = s =>
//         typeof s === 'string' &&
//         /something went wrong/i.test(s) &&
//         /try again/i.test(s);

//       const normalize = (opts = {}) => {
//         const norm = { ...opts };
//         norm.title = cleanTitle(norm.title);
//         if (shouldDropMsg(norm.message)) delete norm.message;

//         // Drop toasts that are just the generic fallback during initial load or with no message
//         if (
//           (norm.type === 'error' || norm.variant === 'error') &&
//           (
//             !norm.message ||
//             isGeneric(norm.message) ||
//             isGeneric(norm.title)
//           ) &&
//           // If after cleaning the title is empty or just the generic phrase, mark to drop
//           (norm.title == null ||
//             norm.title === '' ||
//             /^something went wrong$/i.test(norm.title))
//         ) {
//           norm.__drop = true;
//         }
//         return norm;
//       };

//       if (originals.show) {
//         uiNotificationService.show = (opts = {}) => {
//           const o = normalize(opts);
//           if (o.__drop) return;
//           if ((o?.type === 'error' && muted()) || shouldDropMsg(opts?.message)) return;
//           return originals.show(o);
//         };
//       }

//       if (originals.error) {
//         uiNotificationService.error = (err, options = {}) => {
//           const msg = err?.message ?? options?.message;
//           if (muted() || shouldDropMsg(msg)) return;
//           const o = normalize({ ...options, message: msg || 'Unexpected error' });
//           if (o.__drop) return;
//           return originals.error(err, o);
//         };
//       }

//       if (originals.add) {
//         uiNotificationService.add = (opts = {}) => {
//           const o = normalize(opts);
//           if (o.__drop) return;
//           if ((o?.type === 'error' && muted()) || shouldDropMsg(opts?.message)) return;
//           return originals.add(o);
//         };
//       }

//       for (const name of ['info', 'success', 'warning']) {
//         if (originals[name]) {
//           uiNotificationService[name] = (message, options = {}) => {
//             const o = normalize({ ...options, message, type: name });
//             return uiNotificationService.show(o);
//           };
//         }
//       }

//       // brief, one-time mute at startup to cover first display-set hydration
//       uiNotificationService.__mutedUntil = Date.now() + 2000; // a touch longer
//       setTimeout(() => {
//         uiNotificationService.__mutedUntil = 0;
//       }, 2300);

//       uiNotificationService.__bgPatchedOnce = true;
//       console.info('[appInit] notification hardening installed');
//     }
//   }
//   // ----------------------------------------------------------

//   errorHandler.getHTTPErrorHandler = () => {
//     if (typeof appConfig.httpErrorHandler === 'function') {
//       return appConfig.httpErrorHandler;
//     }
//   };

//   const loadedExtensions = await loadModules([...defaultExtensions, ...appConfig.extensions]);
//   await extensionManager.registerExtensions(loadedExtensions, appConfig.dataSources);

//   if (!appConfig.modes) {
//     throw new Error('No modes are defined! Check your app-config.js');
//   }

//   const loadedModes = await loadModules([...(appConfig.modes || []), ...defaultModes]);

//   appConfig.loadedModes = [];
//   const modesById = new Set();
//   for (let i = 0; i < loadedModes.length; i++) {
//     let mode = loadedModes[i];
//     if (!mode) continue;

//     const { id } = mode;

//     if (mode.modeFactory) {
//       const modeConfiguration =
//         appConfig.modesConfiguration && appConfig.modesConfiguration[id]
//           ? appConfig.modesConfiguration[id]
//           : {};
//       mode = await mode.modeFactory({ modeConfiguration, loadModules });
//     }

//     if (modesById.has(id)) continue;
//     modesById.add(id);
//     if (!mode || typeof mode !== 'object') continue;

//     appConfig.loadedModes.push(mode);
//   }

//   appConfig.modes = appConfig.loadedModes;

//   return {
//     appConfig,
//     commandsManager,
//     extensionManager,
//     servicesManager,
//     serviceProvidersManager,
//     hotkeysManager,
//   };
// }

// export default appInit;

//______________________________________________________________________________________________

import {
  CommandsManager,
  ExtensionManager,
  ServicesManager,
  ServiceProvidersManager,
  HotkeysManager,
  UINotificationService,
  UIModalService,
  UIDialogService,
  UIViewportDialogService,
  MeasurementService,
  DisplaySetService,
  ToolbarService,
  ViewportGridService,
  HangingProtocolService,
  CineService,
  UserAuthenticationService,
  errorHandler,
  CustomizationService,
  PanelService,
  WorkflowStepsService,
  StudyPrefetcherService,
} from '@ohif/core';

import loadModules, { loadModule as peerImport } from './pluginImports';

/**
 * @param {object|func} appConfigOrFunc
 * @param {object[]} defaultExtensions
 * @param {object[]} defaultModes
 */
async function appInit(appConfigOrFunc, defaultExtensions, defaultModes) {
  const commandsManagerConfig = { getAppState: () => {} };

  const commandsManager = new CommandsManager(commandsManagerConfig);
  const servicesManager = new ServicesManager(commandsManager);
  const serviceProvidersManager = new ServiceProvidersManager();
  const hotkeysManager = new HotkeysManager(commandsManager, servicesManager);

  const appConfig = {
    ...(typeof appConfigOrFunc === 'function'
      ? await appConfigOrFunc({ servicesManager, peerImport })
      : appConfigOrFunc),
  };
  appConfig.peerImport ||= peerImport;

  const extensionManager = new ExtensionManager({
    commandsManager,
    servicesManager,
    serviceProvidersManager,
    hotkeysManager,
    appConfig,
  });

  servicesManager.setExtensionManager(extensionManager);

  servicesManager.registerServices([
    UINotificationService.REGISTRATION,
    UIModalService.REGISTRATION,
    UIDialogService.REGISTRATION,
    UIViewportDialogService.REGISTRATION,
    MeasurementService.REGISTRATION,
    DisplaySetService.REGISTRATION,
    [CustomizationService.REGISTRATION, appConfig.customizationService],
    ToolbarService.REGISTRATION,
    ViewportGridService.REGISTRATION,
    HangingProtocolService.REGISTRATION,
    CineService.REGISTRATION,
    UserAuthenticationService.REGISTRATION,
    PanelService.REGISTRATION,
    WorkflowStepsService.REGISTRATION,
    [StudyPrefetcherService.REGISTRATION, appConfig.studyPrefetcher],
  ]);

  // -------- Notification hardening (no subscriptions) --------
  {
    const { uiNotificationService } = servicesManager.services || {};
    if (uiNotificationService && !uiNotificationService.__bgPatchedOnce) {
      const originals = {};
      for (const k of Object.keys(uiNotificationService)) {
        if (typeof uiNotificationService[k] === 'function') {
          originals[k] = uiNotificationService[k].bind(uiNotificationService);
        }
      }

      const shouldDropMsg = m =>
        m === false || m === 'false' || m === undefined || m === null;

      // Strip any trailing "...false" (glued or not; allow punctuation/spaces after)
      const cleanTitle = t =>
        typeof t === 'string' ? t.replace(/[.\s-]*false[.\s!,:;?\-]*$/i, '') : t;

      const muted = () => Date.now() < (uiNotificationService.__mutedUntil || 0);

      // Generic OHIF fallback text checker
      const isGeneric = s =>
        typeof s === 'string' &&
        /something\s+went\s+wrong/i.test(s) &&
        /try\s+again/i.test(s);

      // Decide if this toast should be dropped purely by its content
      const shouldDropToast = (rawOpts = {}) => {
        const rawTitle = String(rawOpts.title ?? '');
        const rawMsg   = String(rawOpts.message ?? '');
        const title    = cleanTitle(rawTitle).trim();

        if (
          shouldDropMsg(rawOpts.message) ||   // false/undefined/null
          /wrongfalse/i.test(rawTitle) ||     // e.g. "Something went wrongfalse"
          isGeneric(rawMsg) || isGeneric(title)
        ) {
          return true;
        }

        // After cleaning, a naked "Something went wrong" with no useful message is noise
        if (/^something\s+went\s+wrong$/i.test(title) && (!rawMsg || isGeneric(rawMsg))) {
          return true;
        }

        return false;
      };

      // Normalize options (strip trailing 'false' in title, clear bogus messages)
      const normalize = (opts = {}) => {
        const norm = { ...opts };
        norm.title = cleanTitle(norm.title);
        if (shouldDropMsg(norm.message)) delete norm.message;
        return norm;
      };

      // ---- wrappers: drop by content, not by type/variant ----
      if (originals.show) {
        uiNotificationService.show = (opts = {}) => {
          if (shouldDropToast(opts) || (opts?.type === 'error' && muted())) return;
          return originals.show(normalize(opts));
        };
      }
      if (originals.error) {
        uiNotificationService.error = (err, options = {}) => {
          const msg = err?.message ?? options?.message;
          if (shouldDropToast({ ...options, message: msg }) || muted()) return;
          return originals.error(err, normalize({ ...options, message: msg || 'Unexpected error' }));
        };
      }
      if (originals.add) {
        uiNotificationService.add = (opts = {}) => {
          if (shouldDropToast(opts) || (opts?.type === 'error' && muted())) return;
          return originals.add(normalize(opts));
        };
      }
      for (const name of ['info', 'success', 'warning']) {
        if (originals[name]) {
          uiNotificationService[name] = (message, options = {}) =>
            uiNotificationService.show({ ...options, message, type: name });
        }
      }

      // brief, one-time mute at startup to cover first display-set hydration
      uiNotificationService.__mutedUntil = Date.now() + 2000;
      setTimeout(() => { uiNotificationService.__mutedUntil = 0; }, 2300);

      uiNotificationService.__bgPatchedOnce = true;
      console.info('[appInit] notification hardening installed');
    }
  }
  // ----------------------------------------------------------

  errorHandler.getHTTPErrorHandler = () => {
    if (typeof appConfig.httpErrorHandler === 'function') {
      return appConfig.httpErrorHandler;
    }
  };

  const loadedExtensions = await loadModules([...defaultExtensions, ...appConfig.extensions]);
  await extensionManager.registerExtensions(loadedExtensions, appConfig.dataSources);

  if (!appConfig.modes) {
    throw new Error('No modes are defined! Check your app-config.js');
  }

  const loadedModes = await loadModules([...(appConfig.modes || []), ...defaultModes]);

  appConfig.loadedModes = [];
  const modesById = new Set();
  for (let i = 0; i < loadedModes.length; i++) {
    let mode = loadedModes[i];
    if (!mode) continue;

    const { id } = mode;

    if (mode.modeFactory) {
      const modeConfiguration =
        appConfig.modesConfiguration && appConfig.modesConfiguration[id]
          ? appConfig.modesConfiguration[id]
          : {};
      mode = await mode.modeFactory({ modeConfiguration, loadModules });
    }

    if (modesById.has(id)) continue;
    modesById.add(id);
    if (!mode || typeof mode !== 'object') continue;

    appConfig.loadedModes.push(mode);
  }

  appConfig.modes = appConfig.loadedModes;

  return {
    appConfig,
    commandsManager,
    extensionManager,
    servicesManager,
    serviceProvidersManager,
    hotkeysManager,
  };
}

export default appInit;


