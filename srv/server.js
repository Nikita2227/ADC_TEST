const cds = require('@sap/cds');
const cov2ap = require('@cap-js-community/odata-v2-adapter'); //import library from terminal
cds.on("bootstrap", (app) => app.use(cov2ap()));
module.exports = cds.server;