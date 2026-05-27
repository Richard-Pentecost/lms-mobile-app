import { Platform, StyleSheet, Text, View } from 'react-native';
import { Colours } from '../../constants/colours';
import ListItem from '../ui/ListItem';

const FarmInformation = ({ farm }) => {
  const {
    contactName,
    contactNumber,
    farmName,
    postcode,
    products,
    region,
    comments,
    accessCodes,
  } = farm;

  return (
    <>
      <View style={styles.card} testID="farm-info-card">
        <Text style={styles.heading}>Farm Information</Text>
        <ListItem
          icon="tractor-variant"
          label="Farm Name"
          iconLibrary="MaterialCommunityIcons"
        >
          {farmName}
        </ListItem>
        <ListItem
          icon="address-card-o"
          label="Postcode"
          iconLibrary="FontAwesome"
        >
          {postcode}
        </ListItem>
        <ListItem icon="user" label="Contact Name" iconLibrary="Feather">
          {contactName}
        </ListItem>
        <ListItem
          icon="phone"
          label="Contact Number"
          iconLibrary="Feather"
          bottomBorder={!!region}
        >
          {contactNumber}
        </ListItem>
        {region && (
          <ListItem
            icon="location-outline"
            label="Region"
            iconLibrary="Ionicons"
            bottomBorder={false}
          >
            {region.regionName}
          </ListItem>
        )}
      </View>
      {(accessCodes || comments) && (
        <View style={styles.card} testID="other-information-card">
          <Text style={styles.heading}>Other Information</Text>
          {accessCodes && (
            <ListItem
              icon="unlock"
              label="Access Codes"
              iconLibrary="Feather"
              bottomBorder={!!comments}
            >
              {accessCodes}
            </ListItem>
          )}
          {comments && (
            <ListItem
              icon="comment-text-outline"
              label="Comments"
              iconLibrary="MaterialCommunityIcons"
              bottomBorder={false}
            >
              {comments}
            </ListItem>
          )}
        </View>
      )}
      <View style={styles.card} testID="products-card">
        <Text style={styles.heading}>Products</Text>
        {products.map((product, index) => (
          <ListItem
            icon="flask-outline"
            label={`Product ${index + 1}`}
            iconLibrary="Ionicons"
            key={product.productName}
            bottomBorder={index !== products.length - 1}
          >
            {product.productName}
          </ListItem>
        ))}
      </View>
    </>
  );
};

export default FarmInformation;

const styles = StyleSheet.create({
  card: {
    margin: 16,
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  heading: {
    fontWeight: 'bold',
    fontSize: 28,
    marginTop: 8,
    marginBottom: 16,
    color: Colours.grey900,
  },
});
