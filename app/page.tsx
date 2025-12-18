"use client";

import { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Typography,
  Card,
  CardContent,
  Container,
  Alert,
} from "@mui/material";

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [text, setText] = useState("");
  const [voice, setVoice] = useState("coral");
  const [vibe, setVibe] = useState("Energetic");
  const [instructions, setInstructions] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null); // New error state

  const voices = ["alloy","ash","ballad","coral","echo","fable","nova","onyx","sage","shimmer"];
  const vibes: Record<string, string> = {
    "Energetic": "Voice: High-energy, upbeat, and encouraging, projecting enthusiasm and motivation.",
    "Calm": "Voice: Soft, gentle, and relaxing, with a smooth pace.",
    "Motivational": "Voice: Empowering, action-oriented, and inspiring, with dynamic intonation.",
    "Cheerful": "Voice: Cheerful, positive, and lively, with rising intonation.",
    "Serious": "Voice: Serious, confident, and professional, with clear enunciation.",
  };

  const handleVibeChange = (selectedVibe: string) => {
    setVibe(selectedVibe);
    setInstructions(vibes[selectedVibe]);
  };

  const handleGenerate = async () => {
    if (!text.trim()) {
      setError("Please enter some text to generate audio."); // Validation
      return;
    }

    setLoading(true);
    setError(null);
    setAudioUrl(null);

    try {
      const response = await fetch("/api/realtime-speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, voice, instructions }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate audio. Please try again.");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred.");
    }
    setLoading(false);
  };

  if (!mounted) return null;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top left, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
        py: 8,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            backdropFilter: "blur(20px)",
            background: "rgba(255,255,255,0.15)",
            borderRadius: 4,
            p: 4,
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
            border: "1px solid rgba(255,255,255,0.18)",
            transition: "transform 0.3s, box-shadow 0.3s",
            "&:hover": {
              transform: "translateY(-8px)",
              boxShadow: "0 12px 40px 0 rgba(31, 38, 135, 0.5)",
            },
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              fontWeight="bold"
              gutterBottom
              sx={{ color: "#fff", textAlign: "center", mb: 3 }}
            >
              AI Text-to-Speech
            </Typography>

            {/* Error Alert */}
            {error && (
              <Alert severity="error" sx={{ mb: 3, backgroundColor: "rgba(255,255,255,0.2)", color: "#fff" }}>
                {error}
              </Alert>
            )}

            <TextField
              label="Enter text"
              multiline
              rows={4}
              fullWidth
              value={text}
              onChange={(e) => setText(e.target.value)}
              sx={{
                mb: 3,
                input: { color: "#fff" },
                label: { color: "rgba(255,255,255,0.7)" },
                "& .MuiOutlinedInput-root": {
                  "& fieldset": { borderColor: "rgba(255,255,255,0.4)" },
                  "&:hover fieldset": { borderColor: "#fff" },
                  "&.Mui-focused fieldset": { borderColor: "#fff" },
                },
              }}
            />

            <TextField
              select
              label="Voice"
              fullWidth
              value={voice}
              onChange={(e) => setVoice(e.target.value)}
              sx={{ mb: 3 }}
            >
              {voices.map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
            </TextField>

            <TextField
              select
              label="Vibe / Tone"
              fullWidth
              value={vibe}
              onChange={(e) => handleVibeChange(e.target.value)}
              sx={{ mb: 3 }}
            >
              {Object.keys(vibes).map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}
            </TextField>

            <TextField
              label="Instructions"
              fullWidth
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              sx={{ mb: 4 }}
            />

            <Button
              variant="contained"
              fullWidth
              size="large"
              onClick={handleGenerate}
              disabled={loading}
              sx={{
                background: "linear-gradient(45deg, #f09433, #bc1888)",
                color: "#fff",
                fontWeight: "bold",
                py: 1.5,
                fontSize: "1rem",
                transition: "0.3s",
                "&:hover": {
                  background: "linear-gradient(45deg, #bc1888, #f09433)",
                  boxShadow: "0px 8px 20px rgba(0,0,0,0.3)",
                },
              }}
            >
              {loading ? "Generating..." : "Generate Audio"}
            </Button>

            {audioUrl && (
              <Box sx={{ mt: 4, textAlign: "center" }}>
                <audio controls src={audioUrl} style={{ width: "100%", borderRadius: 12 }} />
                <Button
                  variant="outlined"
                  href={audioUrl}
                  download="speech.mp3"
                  sx={{
                    mt: 2,
                    borderColor: "#fff",
                    color: "#fff",
                    "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
                  }}
                >
                  Download Audio
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
