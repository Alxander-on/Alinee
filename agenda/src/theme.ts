import { StyleSheet, Platform } from 'react-native';

export const colors = {
  
  olive: '#6A4CFF',
  
  mist: '#E6F4FF',
  black: '#F4ECE6',
  
  text: '#3B2F2F',
  white: '#FFFFFF',
  
  muted: '#9E8B7A'
};

export const fonts = {
  button: Platform.OS === 'android' ? 'sans-serif-medium' : 'HelveticaNeue-Medium',
  title: Platform.OS === 'android' ? 'sans-serif-black' : 'HelveticaNeue-CondensedBold'
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: 'transparent',
  },
  card: {

    backgroundColor: 'rgba(230,244,255,0.86)',
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    flexDirection: 'row',
    alignItems: 'center'
  }
});

export default { colors, globalStyles, fonts };
