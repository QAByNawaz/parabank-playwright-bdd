module.exports = {
  default: {
    require: ["features/step-definitions/*.ts"],
    requireModule: ["ts-node/register"],
    format: ["progress-bar", "html:reports/report.html"],
    publishQuiet: true
  }
};