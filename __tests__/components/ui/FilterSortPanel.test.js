import { fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import FilterSortPanel from '../../../components/ui/FilterSortPanel';
import { region } from '../../../test-utils/data-factory';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 0, height: 0 },
  insets: { top: 0, left: 0, right: 0, bottom: 0 },
};

describe('FilterSortPanel', () => {
  const regions = [region('North West'), region('South East'), region('Wales')];
  let mockFn;
  const setup = (selectedRegion = null) => {
    mockFn = jest.fn();
    render(
      <SafeAreaProvider initialMetrics={initialMetrics}>
        <FilterSortPanel
          regions={regions}
          region={selectedRegion}
          setRegion={mockFn}
        />
      </SafeAreaProvider>
    );
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should render the filter button with the correct text', () => {
    setup();

    expect(screen.getByText('Filter')).toBeTruthy();
    expect(screen.queryByText('Clear filter')).toBeFalsy();
  });

  it('should show correct text, remove the icon and show the clear filter button when there is a region selected', () => {
    setup('North West');

    expect(screen.getByText('Filtering by North West region')).toBeTruthy();
    expect(screen.getByText('Clear filter')).toBeTruthy();
  });

  it('should call setRegion with a blank string when the clear filter button is pressed', () => {
    setup('North West');

    fireEvent.press(screen.getByText('Clear filter'));
    expect(mockFn).toHaveBeenCalledWith('');
  });
});
