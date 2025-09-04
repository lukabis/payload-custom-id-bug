import * as migration_20250602_220250 from './20250602_220250';
import * as migration_20250715_171901_users_sessions from './20250715_171901_users_sessions';

export const migrations = [
  {
    up: migration_20250602_220250.up,
    down: migration_20250602_220250.down,
    name: '20250602_220250',
  },
  {
    up: migration_20250715_171901_users_sessions.up,
    down: migration_20250715_171901_users_sessions.down,
    name: '20250715_171901_users_sessions'
  },
];
