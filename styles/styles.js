import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff'
    },
    card: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
    },
    buttons: {
        padding: 10,
        backgroundColor: '#0d4cfaff',
        borderRadius: 4,
        alignItems: 'center',
    },
    buttonScan: {
        padding: 20,
        backgroundColor: '#0d4cfaff',
        borderRadius: 10,
        alignItems: 'center',
        position: 'absolute',
        bottom: 0,
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 15,
    },
    cardAdress: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
        marginTop: 20,
    },
    text: {
        fontSize: 15,
        fontWeight: '600',
    },
    text2: {
        fontSize: 15,
        fontWeight: '600',
        flexWrap: 'wrap',
        width: '70%',
    },

    textSaldo: {
        fontSize: 25,
        fontWeight: '600',
        color: 'white',
    },
    viewSaldo: {
        width: '100%',
        backgroundColor: '#0d1be6ff',
        padding: 20,
        alignItems: 'center',
        borderRadius: 10,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.62)', // Fundo escuro transparente
    },

    modalContent: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 40,
        alignItems: 'center',
        gap: 30,
    },
    movimentacoes: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
        borderTopWidth: 1,
        padding: 10,
    }
});
