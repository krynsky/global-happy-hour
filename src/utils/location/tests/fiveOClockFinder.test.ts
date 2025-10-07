import { findFiveOClockLocations } from '../fiveOClockFinder';
import * as constants from '../../constants';
import { vi } from 'vitest';

// Mock the constants
vi.mock('../../constants', () => ({
  DRINK_IMAGES: [{ url: 'https://example.com/drink.jpg', description: 'A refreshing drink' }],
  TOAST_PHRASES: [
    { country: 'USA', city: 'New York', phrase: 'Cheers, Big Apple!', pronunciation: '', description: '' },
    { country: 'USA', phrase: 'USA! USA!', pronunciation: '', description: '' },
    { country: 'Global', phrase: 'Cheers!', pronunciation: '', description: '' },
  ],
  TIME_ZONES: [
    { country: 'USA', city: 'New York', timeZone: 'America/New_York', coordinates: [-74.006, 40.7128] },
    { country: 'USA', city: 'Los Angeles', timeZone: 'America/Los_Angeles', coordinates: [-118.2437, 34.0522] },
  ],
}));

describe('findFiveOClockLocations', () => {
  beforeEach(() => {
    // Restore mocks before each test
    vi.restoreAllMocks();
  });

  test('should select the correct country-specific toast when a city-specific one is not available', () => {
    // Mock date to be 5 PM in Los Angeles (which is 8 PM UTC or 9 PM depending on DST, let's use a specific date)
    // Let's set a date where PDT (UTC-7) is active. 5 PM PDT is 00:00 UTC the next day.
    const mockDate = new Date('2024-07-01T00:30:00Z'); // This is 5:30 PM in LA
    vi.setSystemTime(mockDate);

    const locations = findFiveOClockLocations();

    const laLocation = locations.find(loc => loc.city === 'Los Angeles');

    // Assertion: The toast phrase for LA should be the generic 'USA! USA!' one,
    // not the 'Cheers, Big Apple!' from New York.
    expect(laLocation).toBeDefined();
    expect(laLocation?.toastPhrase.phrase).toBe('USA! USA!');

    vi.useRealTimers();
  });
});