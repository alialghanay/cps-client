declare module "analysis" {
  /**
   * -------------------------
   * DATA VISUALIZATION (GET DATA RESPONSE INTERFACES)
   * -------------------------
   */
  interface ChartData {
    label: string;
    value: number;
  }

  interface ColorFulChartData extends ChartData {
    fill: string;
  }

  /**
   * -------------------------
   * Speech Recognition
   * -------------------------
   */
  interface SpeechRecognitionRequest {
    file: Blob;
  }
  interface SpeechRecognitionResponse {
    text: string;
  }
}
