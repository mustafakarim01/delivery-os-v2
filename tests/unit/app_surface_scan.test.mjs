import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  detect_project_adapter,
  scan_app_surfaces,
  write_app_surface_scan,
  validate_app_surface_scan,
} from '../../src/lib/governance/app_surface_scan.mjs';

test('detect_project_adapter identifies Laravel repositories', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-laravel-'));
  fs.writeFileSync(path.join(temp_dir, 'artisan'), '');
  fs.mkdirSync(path.join(temp_dir, 'routes'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, 'routes/web.php'), "Route::get('/', fn () => view('welcome'));");
  assert.equal(detect_project_adapter(temp_dir), 'laravel');
});

test('scan_app_surfaces extracts Laravel routes and pages', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-scan-'));
  fs.writeFileSync(path.join(temp_dir, 'artisan'), '');
  fs.mkdirSync(path.join(temp_dir, 'routes'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, 'routes/web.php'), `
Route::get('/dashboard', fn () => null);
Route::post('orders', fn () => null);
`);
  const pages_dir = path.join(temp_dir, 'resources/js/pages/orders');
  fs.mkdirSync(pages_dir, { recursive: true });
  fs.writeFileSync(path.join(pages_dir, 'Index.vue'), '<template></template>');

  const result = scan_app_surfaces(temp_dir);
  assert.equal(result.ok, true);
  assert.ok(result.records.some((record) => record.source_ref === 'routes/web.php:/dashboard'));
  assert.ok(result.records.some((record) => record.source_ref.endsWith('resources/js/pages/orders/Index.vue')));
});

test('validate_app_surface_scan fails when inventory misses scanned routes', () => {
  const temp_dir = fs.mkdtempSync(path.join(os.tmpdir(), 'delivery-os-scan-validate-'));
  fs.writeFileSync(path.join(temp_dir, 'artisan'), '');
  fs.mkdirSync(path.join(temp_dir, 'routes'), { recursive: true });
  fs.writeFileSync(path.join(temp_dir, 'routes/web.php'), `Route::get('/dashboard', fn () => null);`);
  write_app_surface_scan(temp_dir);

  const progress = {
    phases: {
      '03_future_state_journeys_features': { status: 'in_progress' },
    },
    app_surfaces: {
      records: [],
    },
  };
  const registry = {
    journeys: {
      'Journey-001': { title: 'Only journey', status: 'in_progress', feature_ids: [] },
    },
  };

  const result = validate_app_surface_scan(progress, temp_dir, registry);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => /missing .* scanned route\/page/.test(error)));
});
