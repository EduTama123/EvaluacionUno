import React from 'react'
import { StyleSheet, View } from 'react-native'

export const EjercicioDosScreen = () => {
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
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    boxBlue:{
        backgroundColor: 'blue',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'relative',
        
    },
    boxOrange:{
        backgroundColor: 'orange',
        width: 100,
        height: 100,
        borderWidth: 10,
        position: 'relative',
        borderColor: 'white',

    },
    boxAqua:{
        backgroundColor: 'aqua',
        width: '100%',
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'relative',
        
    }
})