import { View, Text, ImageBackground, KeyboardAvoidingView, Platform } from "react-native"
import { styles } from './style';
import fundo from '../../assets/perfectDaysPoster.jpg'
import { useNavigation } from '@react-navigation/native';
import { InputField } from "../../components/InputField";
import { Button } from '../../components/Button';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

export const Login = () => {

    const navigation = useNavigation();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    
    return (
        <KeyboardAvoidingView 
            style={{ flex: 1 }} 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ImageBackground source={fundo} style={styles.fundo}>
            <LinearGradient
                colors={['transparent', '#14181c']}
                locations={[0.4,0.7]}
                style={styles.gradiente}>
        <View style={styles.logoContainer}>
            <View style={[styles.circulo, styles.circuloLaranja]} />
            <View style={[styles.circulo, styles.circuloVerde]} />
            <View style={[styles.circulo, styles.circuloAzul]} />
        </View>
            <Text style={styles.title}>Sign in to Letterboxd</Text>
            <InputField placeholder="Username" value={username}onChangeText={setUsername}/>
            <InputField placeholder="Password" secureTextEntry value={password} onChangeText={setPassword}/>
        <View style={styles.botoesContainer}>
            <Button texto="JOIN" />
            <Button texto="RESET PASSWORD" />
            <Button texto="GO" verde onPress={() => navigation.navigate('StackHome')} />
        </View>
            <Text style={styles.rodape}>
                Artwork from <Text style={styles.rodapeNegrito}> Perfect Days</Text>
            </Text>
            </LinearGradient>
        </ImageBackground>
        </KeyboardAvoidingView>
    )
}