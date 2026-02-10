import { motion } from "framer-motion";
import {
  Building2,
  Radio,
  Search,
  ShieldAlert,
  Package,
  BarChart3,
  Settings2,
  Plug,
  Heart,
} from "lucide-react";

const apps = [
  { name: "CareBuild", subtitle: "Digital Twin", icon: Building2, color: "#FF6B35", angle: 0 },
  { name: "CareSet", subtitle: "Infrastructure", icon: Radio, color: "#00C48C", angle: 45 },
  { name: "CareVie", subtitle: "Asset Tracking", icon: Search, color: "#8B5CF6", angle: 90 },
  { name: "CareAlert", subtitle: "Geofencing", icon: ShieldAlert, color: "#F59E0B", angle: 135 },
  { name: "CareLog", subtitle: "Logistics", icon: Package, color: "#3B82F6", angle: 180 },
  { name: "CarePath", subtitle: "Analytics", icon: BarChart3, color: "#EC4899", angle: 225 },
  { name: "CareOrg", subtitle: "Orchestration", icon: Settings2, color: "#10B981", angle: 270 },
  { name: "CareAPI", subtitle: "FHIR Access", icon: Plug, color: "#6366F1", angle: 315 },
];

export function AppsCircle({ size = 500 }: { size?: number }) {
  const centerSize = size * 0.28;
  const nodeSize = size * 0.19;
  const iconSize = size * 0.055;
  const radius = size * 0.38;

  return (
    <div className="relative" style={{ width: size, height: size }} data-testid="apps-circle">
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
        {apps.map((app, i) => {
          const rad = (app.angle - 90) * (Math.PI / 180);
          const x = size / 2 + radius * Math.cos(rad);
          const y = size / 2 + radius * Math.sin(rad);
          return (
            <motion.line
              key={i}
              x1={size / 2}
              y1={size / 2}
              x2={x}
              y2={y}
              stroke={`${app.color}60`}
              strokeWidth={1.5}
              strokeDasharray="4 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
            />
          );
        })}
      </svg>

      <motion.div
        className="absolute flex flex-col items-center justify-center rounded-full text-white"
        style={{
          width: centerSize,
          height: centerSize,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "linear-gradient(135deg, #2e5cbf 0%, #008ed3 100%)",
          boxShadow: "0 8px 32px rgba(46, 92, 191, 0.4)",
          zIndex: 10,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
        data-testid="center-core"
      >
        <Heart className="mb-1" style={{ width: iconSize * 0.9, height: iconSize * 0.9 }} />
        <span className="font-bold leading-tight text-center" style={{ fontFamily: '"AA Stetica Medium", sans-serif', fontSize: size * 0.038 }}>
          CareFlow
        </span>
        <span className="opacity-80 mt-0.5" style={{ fontSize: size * 0.022 }}>
          Data Backbone
        </span>
      </motion.div>

      {apps.map((app, i) => {
        const rad = (app.angle - 90) * (Math.PI / 180);
        const x = size / 2 + radius * Math.cos(rad) - nodeSize / 2;
        const y = size / 2 + radius * Math.sin(rad) - nodeSize / 2;
        const Icon = app.icon;

        return (
          <motion.div
            key={app.name}
            className="absolute flex flex-col items-center justify-center rounded-full cursor-pointer"
            style={{
              width: nodeSize,
              height: nodeSize,
              left: x,
              top: y,
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(255,255,255,0.85))`,
              border: `2.5px solid ${app.color}`,
              boxShadow: `0 4px 16px ${app.color}30, 0 2px 8px rgba(0,0,0,0.08)`,
              zIndex: 5,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.08, type: "spring", stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.15, boxShadow: `0 8px 28px ${app.color}50, 0 4px 12px rgba(0,0,0,0.12)`, zIndex: 20 }}
            data-testid={`app-node-${app.name.toLowerCase()}`}
          >
            <Icon className="mb-0.5" style={{ color: app.color, width: iconSize, height: iconSize }} />
            <span className="font-semibold text-center leading-tight" style={{ color: "#1a2332", fontFamily: '"AA Stetica Medium", sans-serif', fontSize: size * 0.025 }}>
              {app.name}
            </span>
            <span className="text-center leading-tight" style={{ color: "#6B7280", fontSize: size * 0.018 }}>
              {app.subtitle}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
