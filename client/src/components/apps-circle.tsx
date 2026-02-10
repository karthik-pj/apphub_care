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
  const centerSize = size * 0.32;
  const nodeSize = size * 0.18;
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
              stroke="url(#lineGrad)"
              strokeWidth={2}
              strokeDasharray="6 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.4 }}
              transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
            />
          );
        })}
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2e5cbf" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#008ed3" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div
        className="absolute flex flex-col items-center justify-center rounded-full text-white shadow-lg"
        style={{
          width: centerSize,
          height: centerSize,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background: "linear-gradient(135deg, #2e5cbf 0%, #008ed3 100%)",
          zIndex: 10,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
        data-testid="center-core"
      >
        <Heart className="w-8 h-8 mb-1" />
        <span className="font-serif text-lg font-bold leading-tight text-center">CareFlow</span>
        <span className="text-[0.65rem] opacity-90 mt-0.5">Data Backbone</span>
      </motion.div>

      {apps.map((app, i) => {
        const rad = (app.angle - 90) * (Math.PI / 180);
        const x = size / 2 + radius * Math.cos(rad) - nodeSize / 2;
        const y = size / 2 + radius * Math.sin(rad) - nodeSize / 2;
        const Icon = app.icon;

        return (
          <motion.div
            key={app.name}
            className="absolute flex flex-col items-center justify-center rounded-full bg-white cursor-pointer"
            style={{
              width: nodeSize,
              height: nodeSize,
              left: x,
              top: y,
              border: `3px solid ${app.color}`,
              boxShadow: `0 6px 20px ${app.color}20`,
              zIndex: 5,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.08, type: "spring", stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.12, boxShadow: `0 10px 30px ${app.color}40`, zIndex: 20 }}
            data-testid={`app-node-${app.name.toLowerCase()}`}
          >
            <Icon className="w-6 h-6 mb-1" style={{ color: app.color }} />
            <span className="text-[0.65rem] font-semibold text-center leading-tight" style={{ color: "#1a2332" }}>
              {app.name}
            </span>
            <span className="text-[0.5rem] text-center leading-tight" style={{ color: "#6B7280" }}>
              {app.subtitle}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
