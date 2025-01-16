"use client";

import { useAppDispatch } from "@/hooks/redux-hooks";
import * as React from "react";
import { Mic, StopCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { PostSpeechRecognition } from "@/lib/features/analysis/action";
import { useSession } from "next-auth/react";

const Textarea = ({
  className,
  value: externalValue,
  onChange: externalOnChange,
  ...props
}: React.ComponentProps<"textarea"> & {
  value?: string;
  onChange?: (value: string) => void;
}) => {
  const [isRecording, setIsRecording] = React.useState(false);
  const [recorder, setRecorder] = React.useState<MediaRecorder | null>(null);
  const [localValue, setLocalValue] = React.useState<string>(
    externalValue || ""
  );
  const dispatch = useAppDispatch();
  const { data } = useSession();

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const newRecorder = new MediaRecorder(stream);
      setRecorder(newRecorder);

      newRecorder.ondataavailable = async (event) => {
        const audioBlob = event.data;
        if (!audioBlob) {
          toast.warning("No audio recorded.");
          return;
        }

        dispatch(
          PostSpeechRecognition({
            data: { file: audioBlob },
            token: data?.user.access,
          })
        ).then((res) => {
          if (res.meta.requestStatus === "fulfilled") {
            console.log("res.payload", res.payload);
            const transcription = (res.payload as { text: string }).text;

            // Update local state
            setLocalValue(transcription);

            // Call external onChange handler if provided
            if (externalOnChange) {
              externalOnChange(transcription);
            }
          } else {
            toast.error("Failed to process the recording.");
          }
        });
      };

      newRecorder.start();
      setIsRecording(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      toast.error("Microphone access error: " + errorMessage);
    }
  };

  const stopRecording = () => {
    if (recorder) {
      recorder.stop();
      setIsRecording(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setLocalValue(value);

    // Call external onChange handler if provided
    if (externalOnChange) {
      externalOnChange(value);
    }
  };

  return (
    <div className="relative w-full">
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        value={localValue}
        onChange={handleChange}
        {...props}
      />
      <button
        className="absolute bottom-0 left-2 btn btn-icon"
        onClick={isRecording ? stopRecording : startRecording}
        type="button"
      >
        {isRecording ? (
          <StopCircle className="text-red-500" size={20} />
        ) : (
          <Mic size={20} />
        )}
      </button>
      <style jsx>{`
        .btn-icon {
          background: transparent;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
        }

        .btn-icon:hover {
          background: rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );
};

export { Textarea };
