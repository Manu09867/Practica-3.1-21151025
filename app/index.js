import { StyleSheet, View } from 'react-native';
import Example from './drawer/FormScreen';

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <Example />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffb6b9',
        padding: 15,
    },
});