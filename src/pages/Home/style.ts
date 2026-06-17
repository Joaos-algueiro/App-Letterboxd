import { StyleSheet } from "react-native";

export const styles = StyleSheet.create ({
    container: {
    backgroundColor: '#14181c',
    flex: 1,
    },

    headerContainer: {
    backgroundColor: '#000',
    paddingTop: 10,
    paddingBottom: 10,
    },

    abas: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingHorizontal: 10,
    justifyContent: 'space-between'
    },
    
    title: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 50,
        marginTop: 30,
        textAlign: 'center'

    },
    
    secaoTitulo: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginLeft: 10,
    marginBottom: 10,
    },

    tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#445e6b',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#2c3440',
    },
});