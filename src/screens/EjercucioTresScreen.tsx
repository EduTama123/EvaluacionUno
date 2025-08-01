import React from 'react'
import { StyleSheet, View } from 'react-native'

export const EjercicioTresScreen = () => {
    return (
        <View style={styles.container}>
            <View style={styles.boxBlue}></View>
            <View style={styles.boxOrange}></View>
            <View style={styles.boxAqua}></View>
        </View>
    )
}

// Gestión de estilos
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f2972ff',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    boxBlue: {
        backgroundColor: 'blue',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'relative',
        left:155
    },
    boxOrange: {
        backgroundColor: 'orange',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'relative',
        right:155
    },
    boxAqua: {
        backgroundColor: 'aqua',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'relative',
        bottom: 0
    }
})