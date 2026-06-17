import { StyleSheet } from "react-native";

export const styles = StyleSheet.create ({

    title: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 10
    },

    botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
    gap: 11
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