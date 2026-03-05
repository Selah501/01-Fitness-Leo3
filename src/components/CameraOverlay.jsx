import React, { useRef, useEffect, useState } from 'react';
import { Pose } from '@mediapipe/pose';
import * as cam from '@mediapipe/camera_utils';
import { X, Mic } from 'lucide-react';

const CameraOverlay = ({ onComplete, onCancel }) => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [count, setCount] = useState(0);
    const [feedback, setFeedback] = useState('Positioning...');
    const [status, setStatus] = useState('up'); // 'up' or 'down'

    useEffect(() => {
        const pose = new Pose({
            locateFile: (file) => {
                return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
            },
        });

        pose.setOptions({
            modelComplexity: 1,
            smoothLandmarks: true,
            enableSegmentation: false,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5,
        });

        const onResults = (results) => {
            if (!results.poseLandmarks) return;

            const canvasCtx = canvasRef.current.getContext('2d');
            canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

            // Draw minimal skeleton (optional for MVP aesthetic)
            // For now, let's focus on logic

            const landmarks = results.poseLandmarks;
            const leftHip = landmarks[23];
            const leftKnee = landmarks[25];
            const leftAnkle = landmarks[27];

            // Simple Angle Calculation helper (simplified for 2D)
            const calculateAngle = (a, b, c) => {
                const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
                let angle = Math.abs((radians * 180.0) / Math.PI);
                if (angle > 180.0) angle = 360.0 - angle;
                return angle;
            };

            const kneeAngle = calculateAngle(leftHip, leftKnee, leftAnkle);

            // Squat Logic
            if (kneeAngle < 90) {
                if (status === 'up') {
                    setStatus('down');
                    setFeedback('Good! Now stand up.');
                }
            } else if (kneeAngle > 160) {
                if (status === 'down') {
                    setStatus('up');
                    setCount((prev) => prev + 1);
                    setFeedback('Perfect! +1');
                }
            }
        };

        pose.onResults(onResults);

        if (videoRef.current) {
            const camera = new cam.Camera(videoRef.current, {
                onFrame: async () => {
                    await pose.send({ image: videoRef.current });
                },
                width: 640,
                height: 640,
            });
            camera.start();
        }

        return () => {
            // Cleanup
        };
    }, [status]);

    // Handle completion (e.g., target 10 squats)
    useEffect(() => {
        if (count >= 10) {
            setTimeout(() => {
                onComplete({ count, accuracy: 95 });
            }, 1000);
        }
    }, [count, onComplete]);

    return (
        <div className="absolute inset-0 bg-black flex flex-col">
            <video ref={videoRef} className="hidden" playsInline muted></video>
            <canvas ref={canvasRef} className="w-full h-full object-cover mirror" width="640" height="1138"></canvas>

            {/* UI Overlay */}
            <div className="absolute inset-x-0 top-0 p-8 flex justify-between items-start pointer-events-none">
                <div className="bg-black/50 p-4 rounded-3xl backdrop-blur-md">
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">Squats</p>
                    <p className="text-6xl font-bold neon-orange">{count}</p>
                </div>
                <button
                    onClick={onCancel}
                    className="pointer-events-auto bg-white/20 p-4 rounded-full backdrop-blur-md"
                >
                    <X className="text-white w-8 h-8" />
                </button>
            </div>

            <div className="absolute inset-x-0 bottom-12 px-8 flex flex-col items-center pointer-events-none">
                {/* Leo Feedback Bubble */}
                <div className="bg-zinc-900/90 border-2 border-secondary p-6 rounded-3xl flex items-center gap-4 mb-4 backdrop-blur-xl animate-bounce-subtle">
                    <img src="/assets/characters/leo_action.png" alt="Leo" className="w-16 h-16" />
                    <p className="text-lg font-bold italic">{feedback}</p>
                </div>

                <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-secondary transition-all duration-500"
                        style={{ width: `${(count / 10) * 100}%` }}
                    ></div>
                </div>
            </div>

            <style jsx>{`
        .mirror { transform: scaleX(-1); }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-subtle { animation: bounce-subtle 3s infinite ease-in-out; }
      `}</style>
        </div>
    );
};

export default CameraOverlay;
