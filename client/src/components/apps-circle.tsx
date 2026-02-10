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
} from "lucide-react";

const apps = [
  { name: "CareBuild", subtitle: "Digital Twin", icon: Building2, color: "#2e5cbf", angle: 0 },
  { name: "CareSet", subtitle: "Infrastructure", icon: Radio, color: "#008ed3", angle: 45 },
  { name: "CareVie", subtitle: "Asset Tracking", icon: Search, color: "#6B5FA0", angle: 90 },
  { name: "CareAlert", subtitle: "Geofencing", icon: ShieldAlert, color: "#D4952A", angle: 135 },
  { name: "CareLog", subtitle: "Logistics", icon: Package, color: "#3DA4D4", angle: 180 },
  { name: "CarePath", subtitle: "Analytics", icon: BarChart3, color: "#C0503A", angle: 225 },
  { name: "CareOrg", subtitle: "Orchestration", icon: Settings2, color: "#4DB8A8", angle: 270 },
  { name: "CareAPI", subtitle: "FHIR Access", icon: Plug, color: "#5A5A5A", angle: 315 },
];

export function AppsCircle({ size = 500 }: { size?: number }) {
  const nodeSize = size * 0.24;
  const iconSize = size * 0.07;
  const radius = size * 0.37;

  return (
    <div className="relative" style={{ width: size, height: size }} data-testid="apps-circle">
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth={1.5}
          strokeDasharray="6 8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
      </svg>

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
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.97), rgba(255,255,255,0.88))`,
              border: `2.5px solid ${app.color}`,
              boxShadow: `0 4px 20px ${app.color}35, 0 2px 8px rgba(0,0,0,0.1)`,
              zIndex: 5,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.08, type: "spring", stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.15, boxShadow: `0 8px 32px ${app.color}50, 0 4px 12px rgba(0,0,0,0.15)`, zIndex: 20 }}
            data-testid={`app-node-${app.name.toLowerCase()}`}
          >
            <Icon className="mb-1" style={{ color: app.color, width: iconSize, height: iconSize }} />
            <span className="font-semibold text-center leading-tight" style={{ color: "#1a2332", fontFamily: '"AA Stetica Medium", sans-serif', fontSize: size * 0.028 }}>
              {app.name}
            </span>
            <span className="text-center leading-tight" style={{ color: "#6B7280", fontSize: size * 0.02 }}>
              {app.subtitle}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
