import { fireEvent, render, screen, within, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Route } from '@/routes/index';

// Replace only the browser-only map in these state tests. Real Leaflet clicks
// are also verified against the running app.
vi.mock('@/components/firealert/AreaMap', () => ({
  default: ({ onSelect }: { onSelect: (id: number) => void }) => (
    <button onClick={() => onSelect(2)} aria-label="Select FA-02" />
  ),
}));

afterEach(cleanup);

function openMap() {
  fireEvent.click(screen.getByRole('button', { name: 'Προβολή στον χάρτη' }));
}
function renderPhone() {
  const HomeScreen = Route.options.component;
  if (!HomeScreen) throw new Error('Missing home screen');
  render(<HomeScreen />);
}

describe('Volunteer sensor selection', () => {
  it('hides measurements until FA-02 is selected and keeps the map visible afterward', () => {
    renderPhone();
    openMap();
    expect(screen.queryByRole('region', { name: 'Μετρήσεις αισθητήρων' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Select FA-02' }));
    expect(screen.getByRole('region', { name: 'Μετρήσεις αισθητήρων' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Select FA-02' })).toBeVisible();
  });

  it('resets selection each time the map is opened from home', () => {
    renderPhone();
    openMap();
    fireEvent.click(screen.getByRole('button', { name: 'Select FA-02' }));
    fireEvent.click(screen.getByRole('button', { name: 'Επιστροφή στην αρχική οθόνη' }));
    openMap();
    expect(screen.queryByRole('region', { name: 'Μετρήσεις αισθητήρων' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Select FA-02' }));
    expect(screen.getByRole('region', { name: 'Μετρήσεις αισθητήρων' })).toBeVisible();
  });

  it('preserves the selected sensor and map screen while scenarios update measurements', () => {
    renderPhone();
    openMap();
    fireEvent.click(screen.getByRole('button', { name: 'Select FA-02' }));
    const panel = screen.getByRole('region', { name: 'Μετρήσεις αισθητήρων' });
    expect(within(panel).getByText('39°C')).toBeVisible();
    fireEvent.click(screen.getByRole('radio', { name: /Κανονικές συνθήκες/ }));
    expect(screen.getByTestId('phone-screen-map')).toBeVisible();
    expect(within(panel).getByText('28°C')).toBeVisible();
    expect(within(panel).getByText('48%')).toBeVisible();
    fireEvent.click(screen.getByRole('radio', { name: /Πιθανή πυρκαγιά/ }));
    expect(within(panel).getByText('39°C')).toBeVisible();
    expect(within(panel).getByText('19%')).toBeVisible();
  });
});