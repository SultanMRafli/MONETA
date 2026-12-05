#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/7e003c3567607e8165a892657aa23cd1427847170e000c1ec79850ee33a58afd/contract';
import endContract from '../../snapshots/7e003c3567607e8165a892657aa23cd1427847170e000c1ec79850ee33a58afd/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createNativeEnumType({
        schema: 'public',
        typeName: 'IncidentEventType',
        members: ['STATUS_CHANGED', 'NOTE_ADDED', 'NOTE_CHANGED'],
      }),
      this.createNativeEnumType({
        schema: 'public',
        typeName: 'IncidentStatus',
        members: ['OPEN', 'INVESTIGATING', 'RESOLVED', 'IGNORED'],
      }),
      this.createNativeEnumType({
        schema: 'public',
        typeName: 'ProbeType',
        members: ['ICMP', 'HTTP', 'HTTPS', 'TCP'],
      }),
      this.createNativeEnumType({
        schema: 'public',
        typeName: 'SeverityType',
        members: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
      }),
      this.createTable({
        schema: 'public',
        table: 'detection_results',
        columns: [
          col('anomaly_score', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('created_at', 'timestamptz(6)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('features', 'jsonb', { notNull: true, codecRef: { codecId: 'pg/jsonb@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('incident_id', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('is_anomaly', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('model_name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('model_version', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('target_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('window_end', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('window_start', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'incident_events',
        columns: [
          col('actor_id', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('created_at', 'timestamptz(6)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('event_type', '"IncidentEventType"', {
            notNull: true,
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'IncidentEventType' } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('incident_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('new_status', '"IncidentStatus"', {
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'IncidentStatus' } },
          }),
          col('note', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('old_status', '"IncidentStatus"', {
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'IncidentStatus' } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'incidents',
        columns: [
          col('created_at', 'timestamptz(6)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('detection_count', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('fingerprint', 'character varying(500)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 500 } },
          }),
          col('first_seen_at', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('incident_type', 'character varying(250)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 250 } },
          }),
          col('last_seen_at', 'timestamptz(6)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('resolved_at', 'timestamptz(6)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('severity', '"SeverityType"', {
            notNull: true,
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'SeverityType' } },
          }),
          col('status', '"IncidentStatus"', {
            notNull: true,
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'IncidentStatus' } },
          }),
          col('target_id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('title', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'monitoring_targets',
        columns: [
          col('address', 'character varying(255)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 255 } },
          }),
          col('created_at', 'timestamptz(6)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('created_by', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('interval_seconds', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('is_active', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('name', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
          col('probe_type', '"ProbeType"', {
            notNull: true,
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'ProbeType' } },
          }),
          col('timeout_seconds', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('updated_at', 'timestamptz(6)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'users',
        columns: [
          col('created_at', 'timestamptz(6)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 6 } },
          }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('password_hash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('username', 'character varying(100)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 100 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'detection_results',
        index: 'detection_results_incident_id_idx',
        columns: ['incident_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'detection_results',
        index: 'detection_results_target_id_idx',
        columns: ['target_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'incident_events',
        index: 'incident_events_actor_id_idx',
        columns: ['actor_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'incident_events',
        index: 'incident_events_incident_id_idx',
        columns: ['incident_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'incidents',
        index: 'incidents_fingerprint_idx',
        columns: ['fingerprint'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'incidents',
        index: 'incidents_fingerprint_key',
        columns: ['fingerprint'],
        extras: { unique: true },
      }),
      this.createIndex({
        schema: 'public',
        table: 'incidents',
        index: 'incidents_target_id_idx',
        columns: ['target_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'monitoring_targets',
        index: 'monitoring_targets_created_by_idx',
        columns: ['created_by'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'users',
        index: 'users_username_key',
        columns: ['username'],
        extras: { unique: true },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'detection_results',
        foreignKey: {
          name: 'detection_results_target_id_fkey',
          columns: ['target_id'],
          references: { schema: 'public', table: 'monitoring_targets', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'detection_results',
        foreignKey: {
          name: 'detection_results_incident_id_fkey',
          columns: ['incident_id'],
          references: { schema: 'public', table: 'incidents', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'incident_events',
        foreignKey: {
          name: 'incident_events_actor_id_fkey',
          columns: ['actor_id'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'setNull',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'incident_events',
        foreignKey: {
          name: 'incident_events_incident_id_fkey',
          columns: ['incident_id'],
          references: { schema: 'public', table: 'incidents', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'incidents',
        foreignKey: {
          name: 'incidents_target_id_fkey',
          columns: ['target_id'],
          references: { schema: 'public', table: 'monitoring_targets', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'monitoring_targets',
        foreignKey: {
          name: 'monitoring_targets_created_by_fkey',
          columns: ['created_by'],
          references: { schema: 'public', table: 'users', columns: ['id'] },
          onDelete: 'restrict',
          onUpdate: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
