import React from 'react';
import { StyleSheet } from 'react-native';

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

const login = () => {
  return (
    <ThemedView style={styles.container}> 
    <ThemedText title={true} style={styles.title}>
        Login to Your Account
    </ThemedText>
    </ThemedView>
  )
}

export default login

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center"
    },
    title: {
        textAlign: "center",
        fontSize: 19,
        marginBottom: 30

    }
})