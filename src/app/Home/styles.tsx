import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#D0D2D8',
        paddingTop: 62,
    },
    logo: {
        width: 134,
        height: 34,
        marginBottom: 20,
    },
    content: {
        flex: 1,
        width: "100%",
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 32,
        padding: 24,
        marginTop: 24,
        fontSize: 22,
        fontWeight: 600,
        color: "#5c0606ff"
    },
    form: {
        width: "100%",
        paddingHorizontal: 16,
        gap: 7,
        marginTop: 32,
    },
    header: {
        width: "100%",
        flexDirection: "row",
        gap: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#E4E6EC",
        paddingBottom: 24,
    },
    clearButton: {
        marginLeft: "auto",
    },
    clearText: {
        fontSize: 12,
        color: "#828282",
        fontWeight: 600,
    },
    separator: {
        width: "100%",
        height: 1,
        borderBottomWidth: 1,
        borderBottomColor: "#EEF0F5",
        marginVertical: 16,
    },
    listContent: {
        paddingTop: 24,
        paddingBottom: 62
    },
    emptyText: {
        fontSize: 14,
        color: "#808080",
        textAlign: "center"
    }
})