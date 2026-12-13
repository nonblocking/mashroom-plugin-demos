
import app from './app.js';

const bootstrap = (portalAppHostElement, portalAppSetup, clientServices) => {
    const {appConfig: {message, pingButtonLabel}} = portalAppSetup;
    const {messageBus} = clientServices;
    app(portalAppHostElement, messageBus, message, pingButtonLabel);
};

// This only works for ES and SystemJS modules
export const startPlainES6DemoApp = bootstrap;
