/**
 * @format
 */

import { AppRegistry } from 'react-native';
import { name as appName } from './app.json';
import { enableScreens } from 'react-native-screens';

enableScreens();

if (__DEV__) {
  require('./Reactotron');
}

const App = require('./App').default;

AppRegistry.registerComponent(appName, () => App);
