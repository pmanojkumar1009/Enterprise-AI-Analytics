import { StyleSheet } from "@react-pdf/renderer";

export default StyleSheet.create({

    page: {
        padding: 40,
        backgroundColor: "#FFFFFF",
        fontSize: 11,
        color: "#1E293B",
        fontFamily: "Helvetica",
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#1E40AF",
        textAlign: "center",
        marginBottom: 8,
    },

    subtitle: {
        fontSize: 16,
        textAlign: "center",
        color: "#64748B",
        marginBottom: 35,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#0F172A",
        marginBottom: 10,
    },

    paragraph: {
        fontSize: 11,
        lineHeight: 1.8,
        color: "#334155",
        marginBottom: 15,
    },

    card: {
        border: "1 solid #CBD5E1",
        borderRadius: 8,
        padding: 15,
        marginBottom: 18,
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    column: {
        width: "48%",
    },

    footer: {
        position: "absolute",
        bottom: 20,
        left: 40,
        right: 40,
        borderTop: "1 solid #CBD5E1",
        paddingTop: 8,
        flexDirection: "row",
        justifyContent: "space-between",
        fontSize: 10,
        color: "#64748B",
    },

});