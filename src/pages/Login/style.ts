import { StyleSheet } from "react-native";

export const styles = StyleSheet.create ({
    container: {
        backgroundColor: '#14181c',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 10
    },

    title: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 10
    },

    input: {
        color: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#456',
        width: '100%',
        paddingVertical: 12,
        fontSize: 16,
    },

    botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
    gap: 11
    },  

    botaoCinza: {
        backgroundColor: '#2c3440',
        borderRadius: 6,
        paddingVertical: 10,
        paddingHorizontal: 16,
        alignItems: 'center'
    },

    botaoVerde: {
        backgroundColor: '#00e054',
        borderRadius: 6,
        paddingVertical: 10,
        paddingHorizontal: 16,
        alignItems: 'center'
    },

    textoBotao: {
        color: '#678',
        fontSize: 13
    },

    textoBotaoGo: {
        color: '#fff',
        fontSize: 13
    },

    rodape: {
        color: '#9ab',
        fontSize: 12,
        marginTop: 20,
        textAlign: 'center'
    },

    rodapeNegrito: {
        color: '#fff',
        fontWeight: 'bold'
    },

    fundo : {
        flex: 1,
    },

    logoContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    },

    circulo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginHorizontal: -4,
    },

    circuloLaranja: { backgroundColor: '#ff8000' },
    circuloVerde: { backgroundColor: '#00e054' },
    circuloAzul: { backgroundColor: '#40bcf4' },

    gradiente: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 60,
    },
});