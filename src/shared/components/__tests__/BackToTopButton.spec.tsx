import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import BackToTopButton from '../BackToTopButton';

const scrollWindowTo = (scrollY: number) => {
  vi.stubGlobal('scrollY', scrollY);
  fireEvent.scroll(window);
};

describe('BackToTopButton', () => {
  beforeEach(() => {
    vi.mocked(window.scrollTo).mockClear();
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('is visible only after the first screen', () => {
    render(<BackToTopButton />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    scrollWindowTo(window.innerHeight + 1);
    expect(screen.getByRole('button', { name: 'Back to top' })).toBeVisible();

    scrollWindowTo(0);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('jumps to the second screen, then glides to the top', async () => {
    render(<BackToTopButton />);
    scrollWindowTo(window.innerHeight + 1);

    await userEvent.click(screen.getByRole('button', { name: 'Back to top' }));

    expect(window.scrollTo).toHaveBeenNthCalledWith(1, {
      top: window.innerHeight,
    });
    expect(window.scrollTo).toHaveBeenNthCalledWith(2, {
      top: 0,
      behavior: 'smooth',
    });
  });

  it('does not animate when the user prefers reduced motion', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    render(<BackToTopButton />);
    scrollWindowTo(window.innerHeight + 1);

    await userEvent.click(screen.getByRole('button', { name: 'Back to top' }));

    expect(window.scrollTo).toHaveBeenLastCalledWith({
      top: 0,
      behavior: 'auto',
    });
  });
});
