import React from 'react'
import { StyleSheet, View } from 'react-native'

export const EjercicioUnoScreen = () => {
    return (
        <View style={styles.container}>
            <View style={styles.boxBlue}></View>
            <View style={styles.boxOrange}></View>
            <View style={styles.boxAqua}></View>
        </View>
    )
}

//Gestión de estilos
const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: '#0f2972ff',
        justifyContent: 'center',
        alignItems: 'flex-end',
        
    },
    boxBlue:{
        backgroundColor: 'blue',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'relative',
        right:0
    },
    boxOrange:{
        backgroundColor: 'orange',
        width: 100,
        height: 100,
        borderWidth: 10,
        position: 'relative',
        borderColor: 'white',
        right:0,
        flex:1
    },
    boxAqua:{
        backgroundColor: 'aqua',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'relative',
        bottom: 0,
        right:0
    }
})