import { render, screen } from '@testing-library/react-native';
import ListItem from '../../../components/ui/ListItem';

describe('ListItem', () => {
  const setup = (bottomBorder = true) => {
    render(
      <ListItem
        icon="tractor-variant"
        label="Farm Name"
        iconLibrary="MaterialCommunityIcons"
        bottomBorder={bottomBorder}
        children="The Farm"
      />
    );
  };

  it('should render a label and the text with a bottom border when bottom border is true', () => {
    setup();

    expect(screen.getByText('Farm Name')).toBeTruthy();
    expect(screen.getByText('The Farm')).toBeTruthy();
    const containerStyle = screen.getByTestId('Farm Name-container').props.style;
    const flatStyle = Array.isArray(containerStyle)
      ? Object.assign({}, ...containerStyle)
      : containerStyle;
    expect(flatStyle.borderBottomWidth).toEqual(1);
  });

  it('should not show a bottom border when bottom border is false', () => {
    setup(false);

    const containerStyle = screen.getByTestId('Farm Name-container').props.style;
    const flatStyle = Array.isArray(containerStyle)
      ? Object.assign({}, ...containerStyle)
      : containerStyle;
    expect(flatStyle.borderBottomWidth).toBeFalsy();
  });
});
