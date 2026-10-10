import assert from 'node:assert/strict';
import test from 'node:test';
import { canAssignRole, canManageUsers, canReadAllRecords, canReviewRecords, resolveAppRole } from '../lib/rbac.ts';

test('only the configured Clerk user ID receives super admin access', () => {
  assert.equal(resolveAppRole('user_owner', ' user_owner ', undefined), 'super_admin');
  assert.equal(resolveAppRole('user_other', 'user_owner', 'super_admin'), 'collector');
  assert.equal(resolveAppRole(null, 'user_owner', 'super_admin'), 'collector');
  assert.equal(resolveAppRole(null, 'user_owner', 'admin'), 'collector');
});

test('review permissions accept known staff roles and reject collector', () => {
  assert.equal(resolveAppRole('user_reviewer', undefined, 'reviewer'), 'reviewer');
  assert.equal(resolveAppRole('user_admin', undefined, 'admin'), 'admin');
  assert.equal(resolveAppRole('user_unknown', undefined, 'owner'), 'collector');
  assert.equal(canReviewRecords('collector'), false);
  assert.equal(canReviewRecords('reviewer'), true);
  assert.equal(canReviewRecords('admin'), true);
  assert.equal(canReviewRecords('super_admin'), true);
  assert.equal(canReadAllRecords('collector'), false);
  assert.equal(canReadAllRecords('reviewer'), true);
  assert.equal(canReadAllRecords('admin'), true);
  assert.equal(canReadAllRecords('super_admin'), true);
});

test('only authorized staff can assign roles, and the bootstrap super admin cannot be reassigned', () => {
  assert.equal(canManageUsers('collector'), false);
  assert.equal(canManageUsers('reviewer'), false);
  assert.equal(canManageUsers('admin'), true);
  assert.equal(canManageUsers('super_admin'), true);
  assert.equal(canAssignRole('admin', 'collector', 'reviewer', false), true);
  assert.equal(canAssignRole('admin', 'admin', 'collector', false), false);
  assert.equal(canAssignRole('admin', 'collector', 'admin', false), false);
  assert.equal(canAssignRole('super_admin', 'reviewer', 'admin', false), true);
  assert.equal(canAssignRole('super_admin', 'collector', 'super_admin', false), false);
  assert.equal(canAssignRole('super_admin', 'super_admin', 'collector', true), false);
});
