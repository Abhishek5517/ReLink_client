import { Box, CircularProgress, Typography } from "@mui/material";
import { useEffect, useState } from "react";

type CountDownTimerProps = {
  duration: number;                 
  colors?: string[];                
  colorValues?: number[];        
  onComplete?: () => void;         
};

const CountDownTimer: React.FC<CountDownTimerProps> = ({
  duration,
  colors = [],
  colorValues = [],
  onComplete,
}) => {
  const [timeDuration, setTimeDuration] = useState<number>(duration);
  const [countdownText, setCountdownText] = useState<string>("");
  const [countdownPercentage, setCountdownPercentage] = useState<number>(100);
  const [countdownColor, setCountdownColor] = useState<string>("#004082");

  useEffect(() => {

    if( timeDuration >= 0 ){

        let intervalId: ReturnType<typeof setInterval> | null = setInterval(() => {
            setTimeDuration((prev) => {
                const newTimeDuration = prev - 1;
                const percentage = Math.ceil((newTimeDuration / duration) * 100);
                setCountdownPercentage(percentage);
                
                if (newTimeDuration === 0) {
                    if (intervalId) {
                        clearInterval(intervalId);
                        intervalId = null;
                    }
                    onComplete?.();
                }
                
                return newTimeDuration;
            });
        }, 1000);
        
        return () => {
            if (intervalId) {
                clearInterval(intervalId);
                intervalId = null;
            }
        }
    };
  }, [duration, onComplete]);

  useEffect(() => {
    if( timeDuration < 0) return;
    const minutes = Math.floor(timeDuration / 60);
    const seconds = timeDuration % 60;
    setCountdownText(`${minutes}:${seconds < 10 ? "0" + seconds : seconds}`);
  }, [timeDuration]);

  useEffect(() => {
    if( timeDuration > 0){

        for (let i = 0; i < colorValues.length; i++) {
            if (timeDuration === colorValues[i]) {
                setCountdownColor(colors[i]);
                break;
            }
        }
    }
    if( timeDuration === 0){
        setCountdownColor(colors[1]);
    }
    }, [timeDuration, colors, colorValues]);

  return (
    <Box
      sx={{
        position: "relative",
        width: 30,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        borderRadius: 2,
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CircularProgress
          variant="determinate"
          size={30}
          thickness={4}
          value={100}
          sx={{ color: "#b2b2b2" }}
        />
        <CircularProgress
          variant="determinate"
          size={30}
          thickness={4}
          value={countdownPercentage}
          sx={{
            color: countdownColor,
            position: "absolute",
            left: 0,
            transform: "scaleX(-1) rotate(-90deg)",
            "& .MuiCircularProgress-circle": {
              strokeLinecap: "round",
            },
          }}
        />
      </Box>
      <Typography sx={{ fontWeight: "bold", fontSize: "1.35em", mt: 2 }}>
        {countdownText}
      </Typography>
    </Box>
  );
};

export default CountDownTimer;
