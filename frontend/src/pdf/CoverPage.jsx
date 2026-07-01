import { Page, Text, View } from "@react-pdf/renderer";
import styles from "./styles";

export default function CoverPage() {

    return (

        <Page size="A4" style={styles.page}>

            <View
                style={{
                    marginTop: 120,
                    alignItems: "center",
                }}
            >

                <Text style={styles.title}>
                    Enterprise AI Analytics
                </Text>

                <Text style={styles.subtitle}>
                    Executive Business Intelligence Report
                </Text>

            </View>

            <View
                style={{
                    marginTop: 80,
                    border: "1 solid #CBD5E1",
                    borderRadius: 8,
                    padding: 20,
                }}
            >

                <Text style={styles.sectionTitle}>
                    Report Information
                </Text>

                <Text style={styles.paragraph}>
                    Prepared For:
                    {"\n"}
                    Managing Director
                </Text>

                <Text style={styles.paragraph}>
                    Generated On:
                    {"\n"}
                    {new Date().toLocaleString()}
                </Text>

                <Text style={styles.paragraph}>
                    Platform:
                    {"\n"}
                    Enterprise AI Analytics
                </Text>

                <Text style={styles.paragraph}>
                    Dataset:
                    {"\n"}
                    Amazon Global Orders Dataset
                </Text>

            </View>

            <View
                style={{
                    marginTop: 150,
                    alignItems: "center",
                }}
            >

                <Text
                    style={{
                        color: "#94A3B8",
                        fontSize: 12,
                    }}
                >
                    Confidential • Internal Business Report
                </Text>

            </View>

        </Page>

    );

}