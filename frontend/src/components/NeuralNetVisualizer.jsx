import React, { useEffect, useRef } from 'react';

export default function NeuralNetVisualizer({ height = 280, interactive = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth || 600);
    let h = (canvas.height = height);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      h = canvas.height = height;
      initNetwork();
    };
    window.addEventListener('resize', handleResize);

    // Layer specifications: Input(6), Dense1(10), Dense2(8), Dense3(6), Output(1)
    const layerSizes = [6, 10, 8, 6, 1];
    const layerLabels = ['Input Layer', 'Dense 128', 'Dense 64', 'Dense 32', 'Valuation'];
    let layers = [];
    let signals = [];

    function initNetwork() {
      layers = [];
      const numLayers = layerSizes.length;
      const xMargin = 60;
      const layerSpacing = (width - xMargin * 2) / (numLayers - 1);

      layerSizes.forEach((count, lIdx) => {
        const x = xMargin + lIdx * layerSpacing;
        const nodes = [];
        const ySpacing = (h - 60) / (count + 1);

        for (let i = 0; i < count; i++) {
          const y = 35 + (i + 1) * ySpacing;
          nodes.push({
            x,
            y,
            radius: lIdx === numLayers - 1 ? 9 : 6,
            layerIndex: lIdx,
            nodeIndex: i,
            baseAlpha: 0.7,
            pulse: Math.random() * Math.PI * 2,
          });
        }
        layers.push(nodes);
      });
    }

    initNetwork();

    let mouse = { x: -1000, y: -1000 };
    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    if (interactive) {
      canvas.addEventListener('mousemove', onMouseMove);
    }

    let time = 0;

    function render() {
      time += 0.025;
      ctx.clearRect(0, 0, width, h);

      // Randomly spawn forward pulses
      if (Math.random() < 0.12 && layers.length > 1) {
        const fromLayer = Math.floor(Math.random() * (layers.length - 1));
        const toLayer = fromLayer + 1;
        const fromNode = layers[fromLayer][Math.floor(Math.random() * layers[fromLayer].length)];
        const toNode = layers[toLayer][Math.floor(Math.random() * layers[toLayer].length)];
        signals.push({
          x: fromNode.x,
          y: fromNode.y,
          targetX: toNode.x,
          targetY: toNode.y,
          progress: 0,
          speed: 0.02 + Math.random() * 0.02,
          color: fromLayer === 0 ? '#38bdf8' : fromLayer === 1 ? '#818cf8' : '#34d399',
        });
      }

      // 1. Draw Synapses (Connections)
      for (let l = 0; l < layers.length - 1; l++) {
        const currentNodes = layers[l];
        const nextNodes = layers[l + 1];

        currentNodes.forEach((n1) => {
          nextNodes.forEach((n2) => {
            // Distance to mouse for interactive excitation
            const dist1 = Math.hypot(n1.x - mouse.x, n1.y - mouse.y);
            const isNear = dist1 < 90;

            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = isNear
              ? 'rgba(56, 189, 248, 0.45)'
              : 'rgba(255, 255, 255, 0.05)';
            ctx.lineWidth = isNear ? 1.5 : 0.6;
            ctx.stroke();
          });
        });
      }

      // 2. Draw & Update Pulse Signals
      for (let i = signals.length - 1; i >= 0; i--) {
        const sig = signals[i];
        sig.progress += sig.speed;
        const currX = sig.x + (sig.targetX - sig.x) * sig.progress;
        const currY = sig.y + (sig.targetY - sig.y) * sig.progress;

        ctx.beginPath();
        ctx.arc(currX, currY, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = sig.color;
        ctx.shadowColor = sig.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (sig.progress >= 1) {
          signals.splice(i, 1);
        }
      }

      // 3. Draw Nodes
      layers.forEach((layer, lIdx) => {
        layer.forEach((node) => {
          node.pulse += 0.04;
          const distToMouse = Math.hypot(node.x - mouse.x, node.y - mouse.y);
          const isHovered = distToMouse < 40;

          // Outer Glow
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + (isHovered ? 4 : 2), 0, Math.PI * 2);
          const glowAlpha = 0.15 + 0.15 * Math.sin(node.pulse);
          ctx.fillStyle = lIdx === layers.length - 1
            ? `rgba(52, 211, 153, ${glowAlpha + 0.2})`
            : `rgba(59, 130, 246, ${glowAlpha})`;
          ctx.fill();

          // Inner Node Circle
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          if (lIdx === layers.length - 1) {
            ctx.fillStyle = '#10b981'; // Emerald output
          } else if (lIdx === 0) {
            ctx.fillStyle = '#0284c7'; // Blue input
          } else {
            ctx.fillStyle = isHovered ? '#38bdf8' : '#4f46e5';
          }
          ctx.fill();

          // Core Highlight
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius * 0.45, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        });

        // Layer Title Labels
        const topNode = layer[0];
        if (topNode) {
          ctx.font = '10px Plus Jakarta Sans, sans-serif';
          ctx.fillStyle = 'rgba(148, 163, 184, 0.7)';
          ctx.textAlign = 'center';
          ctx.fillText(layerLabels[lIdx], topNode.x, 18);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (interactive) {
        canvas.removeEventListener('mousemove', onMouseMove);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [height, interactive]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#0e1626]/90 to-[#0b0f19]/90 border border-blue-500/20 shadow-xl shadow-blue-500/5">
      <div className="absolute top-2 left-4 text-[11px] font-mono text-cyan-400/80 uppercase tracking-widest flex items-center gap-1.5 pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        Live Neural Feed-Forward Simulation
      </div>
      <canvas ref={canvasRef} className="w-full block cursor-crosshair" />
    </div>
  );
}
