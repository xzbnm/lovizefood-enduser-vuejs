const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const addressForm = fs.readFileSync(
  path.join(__dirname, '..', 'pages', 'profile', 'components', 'addressForm.vue'),
  'utf8',
);
const mapPickerModal = fs.readFileSync(
  path.join(__dirname, '..', 'components', 'MapPickerModal.vue'),
  'utf8',
);

assert.match(mapPickerModal, /\$emit\('confirm',\s*\{\s*lat,\s*lng,\s*address:/);
assert.match(addressForm, /<map-picker-modal/);
assert.match(addressForm, /:lat="hasPosition \? form\.lat : null"/);
assert.match(addressForm, /:lng="hasPosition \? form\.lng : null"/);
assert.match(addressForm, /@confirm="onMapConfirm"/);
assert.match(addressForm, /:center-lat="mapCenter\.lat"/);
assert.match(addressForm, /:center-lng="mapCenter\.lng"/);
assert.match(addressForm, /v-model="form\.address"/);
assert.match(addressForm, /const address = this\.address \|\| \{\}/);
assert.match(addressForm, /lat: Number\.isFinite\(lat\) \? lat : null/);
assert.match(addressForm, /lng: Number\.isFinite\(lng\) \? lng : null/);
assert.match(addressForm, /onMapConfirm\(\{ lat, lng \}\)/);
assert.match(addressForm, /this\.form\.lat = lat/);
assert.match(addressForm, /this\.form\.lng = lng/);

assert.match(addressForm, /hide-header-close/);
assert.match(addressForm, /#modal-header/);
assert.match(addressForm, /address-form-modal-header__close/);

console.log('address form binds map coordinates and provides a custom modal close button.');
