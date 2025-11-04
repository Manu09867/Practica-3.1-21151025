import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

export default function Destinos() {
    return <ScrollView style={styles.container} />;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e0f7fa', // Fondo tipo Nintendo
    },
});
