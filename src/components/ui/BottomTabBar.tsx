import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors } from '@/src/theme/tokens';

const TABS = ['Games', 'Teams', 'Create', 'Leagues', 'Profile'];

export function BottomTabBar({ state, descriptors, navigation }: any) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: colors.bgSurface, borderTopWidth: 1, borderTopColor: colors.borderSubtle, paddingBottom: 12, paddingTop: 8 }}>
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
        };
        return (
          <TouchableOpacity key={route.key} onPress={onPress} style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ color: isFocused ? colors.accentLime : colors.textSecondary, fontSize: 11, fontWeight: isFocused ? '700' : '500' }}>
              {TABS[index]}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
