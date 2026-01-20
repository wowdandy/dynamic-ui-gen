import { describe, it, expect } from 'vitest';
import { MetadataParser } from './MetadataParser';

describe('MetadataParser', () => {
  it('should parse valid metadata', () => {
    const metadata = {
      screen_id: 'test-screen',
      layout: 'single-column',
      components: [
        {
          id: 'comp-1',
          type: 'Header',
          zone: 'header',
          props: { title: 'Test' },
        },
      ],
    };

    const result = MetadataParser.parse(metadata);

    expect(result.screen_id).toBe('test-screen');
    expect(result.layout).toBe('single-column');
    expect(result.components).toHaveLength(1);
  });

  it('should throw error for missing screen_id', () => {
    const metadata = {
      layout: 'single-column',
      components: [],
    };

    expect(() => MetadataParser.parse(metadata)).toThrow('screen_id is required');
  });

  it('should validate metadata structure', () => {
    const metadata = {
      screen_id: 'test',
      layout: 'single-column',
      components: [],
    };

    const result = MetadataParser.validate(metadata);

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should find component by ID', () => {
    const components = [
      { id: 'comp-1', type: 'Header', zone: 'header' },
      { id: 'comp-2', type: 'FormGroup', zone: 'content' },
    ];

    const found = MetadataParser.findComponentById(components as any, 'comp-2');

    expect(found?.id).toBe('comp-2');
  });
});