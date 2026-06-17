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

    aba: {
    color: '#9ab',
    fontSize: 15,
    fontWeight: 'bold',
    paddingVertical: 6,
    paddingHorizontal: 10,
    },

    abaAtiva: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    backgroundColor: '#2c3440',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 14,
    overflow: 'hidden',
    },
    
    title: {
        fontSize: 20,
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 50,
        marginTop: 30,
        textAlign: 'center'

    },
    
    poster: {
    width: 110,
    height: 165,
    borderRadius: 6,
    marginRight: 8,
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