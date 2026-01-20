import { ScreenMetadata } from '@/types/metadata';
import { MetadataParser } from '@/engine/parser/MetadataParser';

export const validateScreenMetadata = (
  metadata: ScreenMetadata
): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Basic validation
  if (!metadata.screen_id) {
    errors.push('Screen ID is required');
  }

  if (!metadata.layout) {
    errors.push('Layout is required');
  }

  if (!metadata.components || metadata.components.length === 0) {
    errors.push('At least one component is required');
  }

  // Use parser validation
  const parserResult = MetadataParser.validate(metadata);
  errors.push(...parserResult.errors);

  return {
    valid: errors.length === 0,
    errors,
  };
};