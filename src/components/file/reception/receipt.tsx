import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import { PostFileResponse } from "file";

Font.register({
  family: "Cairo",
  src: "/fonts/Cairo/static/Cairo-Regular.ttf",
  fontStyle: "normal",
  fontWeight: "normal",
});

// Define styles
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 12,
    fontFamily: "Cairo",
    textAlign: "right", // Align all text to the right
    direction: "rtl", // Set text direction to RTL for Arabic
  },
  section: {
    marginBottom: 15,
    padding: 10,
    borderBottom: "1px solid #ddd",
  },
  heading: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  label: {
    fontWeight: "bold",
  },
  value: {
    marginBottom: 5,
  },
  table: {
    width: "100%",
    marginTop: 10,
    border: "1px solid #ddd",
  },
  tableRow: {
    flexDirection: "row",
  },
  tableCell: {
    flex: 1,
    border: "1px solid #ddd",
    padding: 5,
    fontSize: 10,
  },
});

interface ReceiptProps {
  data: PostFileResponse;
}

const Receipt = ({ data }: ReceiptProps) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* File Information */}
        <View style={styles.section}>
          <Text style={styles.heading}>معلومات الملف</Text>
          <Text style={styles.label}>رقم الملف:</Text>
          <Text style={styles.value}>{data.fileNo}</Text>
          <Text style={styles.label}>الحالة:</Text>
          <Text style={styles.value}>{data.status}</Text>
          <Text style={styles.label}>تاريخ الإنشاء:</Text>
          <Text style={styles.value}>{data.createdAt}</Text>
        </View>

        {/* Patient Information */}
        <View style={styles.section}>
          <Text style={styles.heading}>معلومات المريض</Text>
          <Text style={styles.label}>الاسم:</Text>
          <Text style={styles.value}>{data.patient.name}</Text>
          <Text style={styles.label}>الاسم الكامل (بالعربية):</Text>
          <Text style={styles.value}>{data.patient.fullNameInArabic}</Text>
          <Text style={styles.label}>اسم الأم:</Text>
          <Text style={styles.value}>{data.patient.motherName}</Text>
          <Text style={styles.label}>تاريخ الميلاد:</Text>
          <Text style={styles.value}>{data.patient.birthDate}</Text>
          <Text style={styles.label}>البريد الإلكتروني:</Text>
          <Text style={styles.value}>{data.patient.email}</Text>
          <Text style={styles.label}>رقم الهاتف:</Text>
          <Text style={styles.value}>{data.patient.phoneNumber}</Text>
          <Text style={styles.label}>كلمة المرور:</Text>
          <Text style={styles.value}>{data.patient.password}</Text>
        </View>

        {/* Clinic Data */}
        <View style={styles.section}>
          <Text style={styles.heading}>بيانات العيادة</Text>
          <Text style={styles.label}>اسم المنشأة الطبية:</Text>
          <Text style={styles.value}>
            {data.clinicData.medicalFacilityName}
          </Text>
          <Text style={styles.label}>السجل الطبي:</Text>
          <Text style={styles.value}>{data.clinicData.histroy}</Text>
          <Text style={styles.label}>الطبيب:</Text>
          <Text style={styles.value}>{data.clinicData.doctor}</Text>
          <Text style={styles.label}>حالة فيروس HIV:</Text>
          <Text style={styles.value}>
            {data.clinicData.hivStatus ? "إيجابي" : "سلبي"}
          </Text>
          <Text style={styles.label}>حالة فيروس HCV:</Text>
          <Text style={styles.value}>
            {data.clinicData.hcvStatus ? "إيجابي" : "سلبي"}
          </Text>
          <Text style={styles.label}>حالة فيروس HBV:</Text>
          <Text style={styles.value}>
            {data.clinicData.hbvStatus ? "إيجابي" : "سلبي"}
          </Text>
        </View>

        {/* Sample Information */}
        <View style={styles.section}>
          <Text style={styles.heading}>معلومات العينة</Text>
          {data.sample.map((sample, index) => (
            <View key={index} style={styles.table}>
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>مصدر العينة:</Text>
                <Text style={styles.tableCell}>{sample.sampleSource}</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>تاريخ العينة:</Text>
                <Text style={styles.tableCell}>{sample.sampleDate}</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>نوع العينة:</Text>
                <Text style={styles.tableCell}>{sample.sampleType}</Text>
              </View>
              <View style={styles.tableRow}>
                <Text style={styles.tableCell}>المسحة:</Text>
                <Text style={styles.tableCell}>{sample.specimen}</Text>
              </View>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export default Receipt;
