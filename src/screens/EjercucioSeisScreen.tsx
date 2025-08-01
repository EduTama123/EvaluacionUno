import React from 'react'
import { StyleSheet, View } from 'react-native'

export const EjercicioSeisScreen = () => {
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
        justifyContent: 'space-between',
    },
    boxBlue: {
        backgroundColor: 'blue',
        borderWidth: 10,
        borderColor: 'white',
        position: 'relative',
        flex: 1,
        width: '100%',
    },
    boxOrange: {
        backgroundColor: 'orange',
        borderWidth: 10,
        borderColor: 'white',
        alignSelf: 'center',
        position: 'relative',
        flex: 1,
        width: '100%', 
    },
    boxAqua: {
        backgroundColor: 'aqua',
        borderWidth: 10,
        borderColor: 'white',
        alignSelf: 'flex-end',
        position: 'relative',
        flex: 2,
        width: '100%',  
    }
})