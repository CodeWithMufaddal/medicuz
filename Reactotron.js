import Reactotron, { asyncStorage, networking } from 'reactotron-react-native';

const reactotron = Reactotron.configure({
  // Android reaches the desktop Reactotron app through `adb reverse tcp:9090 tcp:9090`.
  host: '127.0.0.1',
  name: 'Medicuz',
})
  .useReactNative(asyncStorage())
  .use(networking())
  .connect();

export default reactotron;
