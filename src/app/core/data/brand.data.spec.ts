/// <reference types="node" />
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { PEOPLE_GROUPS } from './brand.data';

describe('team profiles', () => {
  const people = PEOPLE_GROUPS.flatMap((group) => group.people);

  it('gives every group and person a unique name', () => {
    const ids = PEOPLE_GROUPS.map((group) => group.id);
    expect(new Set(ids).size).toBe(ids.length);
    const names = people.map((person) => person.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('only points at portraits that exist in public/', () => {
    for (const person of people) {
      if (person.photo) expect(existsSync(join('public', person.photo)), person.photo).toBe(true);
    }
  });

  it('links LinkedIn profiles over https only', () => {
    for (const person of people) {
      if (person.linkedin) expect(person.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\/in\/[^/]+\/$/);
    }
  });
});
