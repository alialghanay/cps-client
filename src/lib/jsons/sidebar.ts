import {
  ChartBar,
  ClipboardList,
  ClipboardPlus,
  Mic,
  User,
} from "lucide-react";
import { ISides } from "ui";

const sides: ISides = {
  sides: [
    {
      title: "فحوصات وتقارير طيبية",
      url: "/",
      icon: ChartBar,
    },
    {
      title: "الإدارة",
      items: [
        {
          title: "الأطباء",
          url: "/management/doctors",
        },
        {
          title: "العيادات والمستشفيات",
          url: "/management/medical-facilities",
        },
        {
          title: "الكادر الوظيفي",
          url: "/management/employee",
        },
      ],
      icon: ClipboardList,
    },
    {
      title: "الاستعلامات",
      url: "/reception",
      icon: User,
    },
    {
      title: "التشخيص",
      url: "/diagnosis",
      icon: ClipboardPlus,
    },
  ],
  tools: [
    {
      title: "تحويل الصوت إلى نص",
      url: "/speech-recognition",
      icon: Mic,
    },
  ],
};

export default sides;
