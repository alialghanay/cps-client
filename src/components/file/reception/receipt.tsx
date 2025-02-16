/* eslint-disable */
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  Image,
} from "@react-pdf/renderer";
import { PostFileResponse } from "file";
import fileState from "@/lib/jsons/file-status.json";
import logo from "./assets/logo.png";
import convertBase64ToBlobURL from "@/lib/utils/convertBase64ToBlobURL";

Font.register({
  family: "Cairo",
  src: "/fonts/Cairo/static/Cairo-Regular.ttf",
  fontStyle: "normal",
  fontWeight: "normal",
});

const styles = StyleSheet.create({
  page: {
    padding: 24,
    fontSize: 12,
    fontFamily: "Cairo",
    textAlign: "right",
    direction: "rtl",
    border: "4px solid #c30010",
  },
  header: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  section: {
    marginBottom: 15,
    padding: 10,
    borderBottom: "1px solid #ddd",
  },
  table: {
    width: "100%",
    border: "1px solid #ddd",
    borderCollapse: "collapse",
    textAlign: "right",
  },
  tableRow: {
    flexDirection: "row-reverse",
    borderBottom: "1px solid #ddd",
  },
  tableCell: {
    flex: 1,
    padding: 5,
    fontSize: 10,
    borderRight: "1px solid #ddd",
  },
  heading: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 5,
  },
  qrCode: {
    width: 80,
    height: 80,
    alignSelf: "center",
    marginTop: 10,
  },
});

interface ReceiptProps {
  data: PostFileResponse;
  qrCodeUrl: string;
}

const Receipt = ({ data, qrCodeUrl }: ReceiptProps) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View
            style={{
              textAlign: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "#c30010" }}>دولة ليبيا</Text>
            <Text style={styles.heading}>مستشفي طرابلس المركزي</Text>
            <Text style={styles.heading}>قسم علم الامراض</Text>
          </View>
          <Image src={logo.src} style={{ width: 100, height: 100 }} />
          <View
            style={{
              textAlign: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "#c30010" }}>STATE OF LIBYA</Text>
            <Text>TRIPOLI CENTRAL HOSPITAL</Text>
            <Text>DEPARTMENT OF PATHOLOGY</Text>
          </View>
        </View>

        {/* File Information Table */}
        <View style={styles.section}>
          <Text style={styles.heading}>معلومات الملف</Text>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>رقم الملف</Text>
              <Text style={styles.tableCell}>{data.fileNo}</Text>
              <Text style={styles.tableCell}>الحالة</Text>
              <Text style={styles.tableCell}>
                {fileState.find((s) => s.value == data.status)?.label ?? ""}
              </Text>
            </View>
          </View>
        </View>

        {/* Patient Information Table */}
        <View style={styles.section}>
          <Text style={styles.heading}>معلومات المريض</Text>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>الاسم</Text>
              <Text style={styles.tableCell}>الاسم الكامل (بالعربية)</Text>
              <Text style={styles.tableCell}>البريد الإلكتروني</Text>
              <Text style={styles.tableCell}>رقم الهاتف</Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>{data.patient.name}</Text>
              <Text style={styles.tableCell}>
                {data.patient.fullNameInArabic}
              </Text>
              <Text style={styles.tableCell}>{data.patient.email}</Text>
              <Text style={styles.tableCell}>{data.patient.phoneNumber}</Text>
            </View>
          </View>
        </View>

        {/* Clinic Data Table */}
        <View style={styles.section}>
          <Text style={styles.heading}>بيانات العيادة</Text>
          <View style={styles.table}>
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>اسم المنشأة الطبية</Text>
              <Text style={styles.tableCell}>الطبيب</Text>
            </View>
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>
                {data.clinicData.medicalFacilityName}
              </Text>
              <Text style={styles.tableCell}>{data.clinicData.doctor}</Text>
            </View>
          </View>
        </View>

        {/* QR Code and Date */}
        <View
          style={{
            flexDirection: "row-reverse",
            justifyContent: "space-between",
            marginBottom: 15,
          }}
        >
          <Text style={styles.heading}>كلمة المرور</Text>
          <Image
            src={convertBase64ToBlobURL(qrCodeUrl, qrCodeUrl)}
            style={styles.qrCode}
          />
          <Text style={styles.heading}>تاريخ الإنشاء</Text>
          <Text>{new Date(data.createdAt).toLocaleDateString()}</Text>
        </View>
      </Page>
    </Document>
  );
};

export default Receipt;
