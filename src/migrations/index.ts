import * as migration_20261113_140852_workclub_tables from './20261113_140852_workclub_tables';
import * as migration_20261118_114212_plan_details from './20261118_114212_plan_details';
import * as migration_20261123_125737_plan_modal_fields from './20261123_125737_plan_modal_fields';
import * as migration_20261207_133238_store_custom_amenities from './20261207_133238_store_custom_amenities';

export const migrations = [
  {
    up: migration_20261113_140852_workclub_tables.up,
    down: migration_20261113_140852_workclub_tables.down,
    name: '20261113_140852_workclub_tables',
  },
  {
    up: migration_20261118_114212_plan_details.up,
    down: migration_20261118_114212_plan_details.down,
    name: '20261118_114212_plan_details',
  },
  {
    up: migration_20261123_125737_plan_modal_fields.up,
    down: migration_20261123_125737_plan_modal_fields.down,
    name: '20261123_125737_plan_modal_fields',
  },
  {
    up: migration_20261207_133238_store_custom_amenities.up,
    down: migration_20261207_133238_store_custom_amenities.down,
    name: '20261207_133238_store_custom_amenities'
  },
];
