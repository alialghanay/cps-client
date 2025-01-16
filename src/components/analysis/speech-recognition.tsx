"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { PostSpeechRecognition } from "@/lib/features/analysis/action";
import { Mic, StopCircle } from "lucide-react";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { Textarea } from "../ui/textarea";

const SpeechRecognitionUi = () => {
  const { data } = useSession();
  const dispatch = useAppDispatch();
  const { isLoading, Error, speechText } = useAppSelector(
    (state) => state.analysis
  );

  const [isRecording, setIsRecording] = useState(false);
  const [recorder, setRecorder] = useState<MediaRecorder | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const newRecorder = new MediaRecorder(stream);
      setRecorder(newRecorder);
      newRecorder.ondataavailable = (event) => {
        handleSendAudio(event.data);
      };
      newRecorder.onstop = () => {};
      newRecorder.start();
      setIsRecording(true);
    } catch (error) {
      toast.error("إمكانية الوصول في الميكروفون: " + (error as Error).message);
      toast.error(
        "لم يتم الوصول إلي الميكروفون، يرجي التأكد من تفعيل الميكروفون وإعادة المحاولة."
      );
    }
  };

  const stopRecording = () => {
    if (recorder) {
      recorder.stop();
      setIsRecording(false);
    }
  };

  const handleSendAudio = (audioBlob: Blob) => {
    if (!audioBlob) {
      toast.warning("لم يتم تسجيل أي صوت");
      return;
    }

    const formData = new FormData();
    formData.append("file", audioBlob, "recording.webm");
    dispatch(
      PostSpeechRecognition({
        token: data?.user.access,
        data: { file: audioBlob },
      })
    );
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <h1 className="text-primary text-xl font-bold">تحويل الكلام إلي نص</h1>
      <p className="text-sm text-muted-foreground text-center mt-4">
        يجب ان يكون لديك ميكروفون لتسجيل الصوت وتحويله إلي نص، ويجب ان تتكلم
        باللغة الانجليزية وبوضوح.
      </p>
      <div className="mt-4">
        <Button
          className={`btn btn-primary ${isRecording ? "recording-effect" : ""}`}
          onClick={isRecording ? stopRecording : startRecording}
          size="icon"
        >
          {isRecording ? (
            <StopCircle className="text-red-500" size={24} />
          ) : (
            <Mic size={24} />
          )}
        </Button>
      </div>
      {isLoading && <p>اتظر قليلاً...</p>}
      {Error && <p className="text-red-500">حدث خطأ: {Error}</p>}
      {speechText && (
        <div className="mt-4">
          <h2 className="font-bold">النتائج:</h2>
          <Textarea value={speechText} readOnly />
        </div>
      )}

      <style jsx>{`
        .recording-effect {
          animation: pulse 1s infinite;
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 0, 0, 0.5);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(255, 0, 0, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 0, 0, 0);
          }
        }
      `}</style>
    </div>
  );
};

export default SpeechRecognitionUi;
