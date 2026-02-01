import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

export const BottomNav = () => {
    const router = useRouter();
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', icon: 'home', route: '/home' },
        { name: 'Learn', icon: 'book', route: '/learn' },
        { name: 'Community', icon: 'people', route: '/community' },
        { name: 'Profile', icon: 'person', route: '/profile' },
    ];

    const isActive = (route: string) => {
        return pathname === route;
    };

    return (
        <View style={styles.container}>
            {navItems.map((item) => (
                <TouchableOpacity
                    key={item.route}
                    style={styles.navItem}
                    onPress={() => router.push(item.route as any)}
                >
                    <Ionicons
                        name={isActive(item.route) ? (item.icon as any) : (`${item.icon}-outline` as any)}
                        size={24}
                        color={isActive(item.route) ? Colors.primary : Colors.textLight}
                    />
                    <Text style={[
                        styles.navText,
                        { color: isActive(item.route) ? Colors.primary : Colors.textLight }
                    ]}>
                        {item.name}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        flexDirection: 'row',
        backgroundColor: '#FFF',
        paddingTop: 12,
        paddingBottom: 24,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
        justifyContent: 'space-between',
        width: '100%',
    },
    navItem: {
        alignItems: 'center',
        flex: 1,
    },
    navText: {
        fontSize: 12,
        marginTop: 4,
        fontWeight: '500',
    },
});
