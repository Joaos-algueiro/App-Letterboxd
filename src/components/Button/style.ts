import { StyleSheet } from "react-native";

export const styles = StyleSheet.create ({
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
});
