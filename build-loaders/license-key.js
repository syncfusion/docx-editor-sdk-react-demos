// Replaces the license placeholder in the bundled entry with the key from the
// SYNCFUSION_LICENSE_KEY environment variable, so no key is ever stored in source.
module.exports = function (source) {
    var key = process.env.SYNCFUSION_LICENSE_KEY;
    if (!key) {
        return source;
    }
    return source.replace('{SyncfusionJSLicensekey}', key.replace(/[^A-Za-z0-9+/=_-]/g, ''));
};
