import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DynamicRenderer } from './DynamicRenderer';

describe('DynamicRenderer', () => {
  it('should render single column layout', () => {
    const metadata = {
      screen_id: 'test',
      layout: 'single-column' as const,
      components: [
        {
          id: 'header-1',
          type: 'Header' as const,
          zone: 'header' as const,
          props: { title: 'Test Header' },
        },
      ],
    };

    render(<DynamicRenderer metadata={metadata} />);

    expect(screen.getByText('Test Header')).toBeInTheDocument();
  });

  it('should show error for invalid metadata', () => {
    const metadata = {
      layout: 'single-column' as const,
      components: [],
    } as any;

    render(<DynamicRenderer metadata={metadata} />);

    expect(screen.getByText(/Rendering Error/i)).toBeInTheDocument();
  });
});