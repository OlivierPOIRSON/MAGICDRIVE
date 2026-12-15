import { describe, expect, it } from 'vitest';
import { isDriveSpace } from './index';

describe('isDriveSpace', () => {
  it('accepte uniquement pro et perso', () => {
    expect(isDriveSpace('pro')).toBe(true);
    expect(isDriveSpace('perso')).toBe(true);
    expect(isDriveSpace('PRO')).toBe(false);
    expect(isDriveSpace('autre')).toBe(false);
    expect(isDriveSpace(undefined)).toBe(false);
  });
});
