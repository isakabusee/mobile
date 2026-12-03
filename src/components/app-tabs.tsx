import { NativeTabs } from 'expo-router/native-tabs';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAuth } from '@/providers/AuthProvider';
import AuthScreen from '@/screens/AuthScreen';

export default function AppTabs() {
  const { token, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color="#B53EF1" />
      </View>
    );
  }

  if (!token) {
    return <AuthScreen />;
  }

  return (
    <NativeTabs
      backgroundColor="#120D27"
      indicatorColor="#3A205C"
      labelStyle={{ selected: { color: "#C567F4" } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Coach</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: 'center',
    backgroundColor: '#09051B',
    flex: 1,
    justifyContent: 'center',
  },
});
