/**
 * Lighthouse configuration for auditing Agentic Browsing readiness.
 * Requires Chrome 150+ (with chrome://flags/#enable-webmcp-testing for WebMCP audits)
 * and Lighthouse v13+ CLI (not bundled in the production browser output).
 */
export default {
  extends: 'lighthouse:default',
  settings: {
    onlyCategories: ['agentic-browsing', 'accessibility', 'seo'],
    formFactor: 'desktop',
    screenEmulation: {
      mobile: false,
      width: 1350,
      height: 940,
      deviceScaleFactor: 1,
      disabled: false,
    },
  },
}
