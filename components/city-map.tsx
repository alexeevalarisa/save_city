"use client"

import React from "react"
import { useGame, type BuildingId } from "@/lib/game-context"
import { 
  Home, 
  Fish, 
  Landmark, 
  ShoppingBag, 
  CheckCircle2,
  Cloud
} from "lucide-react"

interface BuildingConfig {
  id: BuildingId
  name: string
  icon: React.ReactNode
  // Absolute position as percentage of container
  position: { x: number; y: number }
  colors: {
    primary: string
    secondary: string
    accent: string
    roof: string
  }
  buildingType: "house" | "dome" | "bank" | "store" | "server"
}

// Buildings positioned along S-curve from top-left to bottom-right
const buildings: BuildingConfig[] = [
  {
    id: "password",
    name: "Дом Паролей",
    icon: <Home className="w-5 h-5" />,
    position: { x: 12, y: 18 }, // Top-left
    colors: {
      primary: "#FF6B6B",
      secondary: "#EE5A5A",
      accent: "#FFE66D",
      roof: "#C0392B",
    },
    buildingType: "house",
  },
  {
    id: "phishing",
    name: "Озеро Правды",
    icon: <Fish className="w-5 h-5" />,
    position: { x: 72, y: 20 }, // Top-right
    colors: {
      primary: "#4ECDC4",
      secondary: "#3DBDB5",
      accent: "#A8E6CF",
      roof: "#2C8A83",
    },
    buildingType: "dome",
  },
  {
    id: "bank",
    name: "Центральный Банк",
    icon: <Landmark className="w-5 h-5" />,
    position: { x: 50, y: 42 }, // Center
    colors: {
      primary: "#FFD93D",
      secondary: "#F9C846",
      accent: "#FFF8DC",
      roof: "#D4A017",
    },
    buildingType: "bank",
  },
  {
    id: "appstore",
    name: "Магазин Приложений",
    icon: <ShoppingBag className="w-5 h-5" />,
    position: { x: 18, y: 55 }, // Middle-left
    colors: {
      primary: "#E74C3C",
      secondary: "#C0392B",
      accent: "#FADBD8",
      roof: "#922B21",
    },
    buildingType: "store",
  },
  {
    id: "cloud",
    name: "Облачное Хранилище",
    icon: <Cloud className="w-5 h-5" />,
    position: { x: 75, y: 58 }, // Middle-right
    colors: {
      primary: "#3498DB",
      secondary: "#2980B9",
      accent: "#AED6F1",
      roof: "#1A5276",
    },
    buildingType: "server",
  },
]

// Isometric Building Component with hover effects
function IsometricBuilding({ config, index }: { config: BuildingConfig; index: number }) {
  const { openBuilding, isCompleted } = useGame()
  const completed = isCompleted(config.id)

  const renderBuilding = () => {
    const { colors, buildingType } = config
    
    switch (buildingType) {
      case "house":
        return (
          <svg viewBox="-60 -30 120 140" className="w-full h-full">
            {/* Shadow */}
            <ellipse cx="0" cy="95" rx="50" ry="18" fill="rgba(0,0,0,0.2)" />
            {/* Left Wall */}
            <path d="M-45,40 L-45,80 L0,100 L0,60 Z" fill={colors.secondary} />
            {/* Right Wall */}
            <path d="M45,40 L45,80 L0,100 L0,60 Z" fill={colors.primary} />
            {/* Roof Left */}
            <path d="M-45,40 L0,20 L0,60 L-45,40 Z" fill={colors.roof} />
            {/* Roof Right */}
            <path d="M45,40 L0,20 L0,60 L45,40 Z" fill={colors.accent} />
            {/* Roof Top */}
            <path d="M0,-5 L-45,40 L0,20 L45,40 Z" fill={colors.roof} />
            {/* Chimney */}
            <path d="M20,5 L20,-10 L30,-10 L30,10 Z" fill={colors.secondary} />
            {/* Window */}
            <path d="M-32,52 L-32,68 L-12,78 L-12,62 Z" fill={colors.accent} opacity="0.85" />
            <path d="M-32,60 L-12,70" stroke={colors.roof} strokeWidth="2" />
            <path d="M-22,56 L-22,73" stroke={colors.roof} strokeWidth="2" />
            {/* Door */}
            <path d="M10,65 L10,95 L28,86 L28,56 Z" fill={colors.roof} />
            <circle cx="25" cy="76" r="2.5" fill={colors.accent} />
          </svg>
        )
      
      case "dome":
        return (
          <svg viewBox="-65 -45 130 150" className="w-full h-full">
            {/* Shadow */}
            <ellipse cx="0" cy="90" rx="55" ry="20" fill="rgba(0,0,0,0.2)" />
            {/* Water around base */}
            <ellipse cx="0" cy="85" rx="60" ry="22" fill="#4FC3F7" opacity="0.6" />
            <ellipse cx="0" cy="82" rx="50" ry="18" fill="#81D4FA" opacity="0.4" />
            {/* Base Left */}
            <path d="M-50,45 L-50,75 L0,95 L0,65 Z" fill={colors.secondary} />
            {/* Base Right */}
            <path d="M50,45 L50,75 L0,95 L0,65 Z" fill={colors.primary} />
            {/* Dome body */}
            <ellipse cx="0" cy="30" rx="50" ry="38" fill={colors.primary} />
            {/* Dome highlight */}
            <ellipse cx="-15" cy="15" rx="20" ry="15" fill="white" opacity="0.2" />
            {/* Dome top */}
            <ellipse cx="0" cy="-5" rx="15" ry="10" fill={colors.roof} />
            {/* Flag */}
            <line x1="0" y1="-5" x2="0" y2="-30" stroke={colors.roof} strokeWidth="2" />
            <path d="M0,-30 L15,-25 L0,-20 Z" fill={colors.accent} />
            {/* Windows */}
            <circle cx="-18" cy="35" r="10" fill={colors.accent} opacity="0.75" />
            <circle cx="18" cy="35" r="10" fill={colors.accent} opacity="0.65" />
            <circle cx="0" cy="18" r="8" fill={colors.accent} opacity="0.8" />
            {/* Fish decoration */}
            <ellipse cx="-25" cy="80" rx="8" ry="4" fill="#FF9800" opacity="0.8" />
            <path d="M-33,80 L-38,76 L-38,84 Z" fill="#FF9800" opacity="0.8" />
          </svg>
        )
      
      case "bank":
        return (
          <svg viewBox="-75 -25 150 140" className="w-full h-full">
            {/* Shadow */}
            <ellipse cx="0" cy="100" rx="65" ry="22" fill="rgba(0,0,0,0.2)" />
            {/* Base platform */}
            <path d="M-60,75 L0,100 L60,75 L0,50 Z" fill="#B8860B" />
            {/* Steps */}
            <path d="M-50,82 L0,102 L50,82 L0,62 Z" fill="#D4A017" />
            {/* Left Wall */}
            <path d="M-52,25 L-52,72 L0,95 L0,48 Z" fill={colors.secondary} />
            {/* Right Wall */}
            <path d="M52,25 L52,72 L0,95 L0,48 Z" fill={colors.primary} />
            {/* Roof base */}
            <path d="M-58,20 L0,45 L58,20 L0,-5 Z" fill={colors.roof} />
            {/* Roof top */}
            <path d="M-52,18 L0,40 L52,18 L0,0 Z" fill={colors.accent} />
            {/* Pillars Left */}
            <path d="M-42,35 L-42,68 L-32,73 L-32,40 Z" fill="white" opacity="0.95" />
            <path d="M-22,45 L-22,78 L-12,83 L-12,50 Z" fill="white" opacity="0.9" />
            {/* Pillars Right */}
            <path d="M42,35 L42,68 L32,73 L32,40 Z" fill="white" opacity="0.9" />
            <path d="M22,45 L22,78 L12,83 L12,50 Z" fill="white" opacity="0.85" />
            {/* Entrance */}
            <path d="M-8,68 L-8,92 L8,92 L8,68 Z" fill={colors.roof} />
            {/* Coin symbol on pediment */}
            <circle cx="0" cy="20" r="14" fill={colors.accent} stroke={colors.roof} strokeWidth="2" />
            <text x="0" y="26" textAnchor="middle" fontSize="16" fontWeight="bold" fill={colors.roof}>$</text>
          </svg>
        )
      
      case "store":
        return (
          <svg viewBox="-60 -20 120 130" className="w-full h-full">
            {/* Shadow */}
            <ellipse cx="0" cy="95" rx="50" ry="18" fill="rgba(0,0,0,0.2)" />
            {/* Left Wall */}
            <path d="M-48,32 L-48,85 L0,108 L0,55 Z" fill={colors.secondary} />
            {/* Right Wall */}
            <path d="M48,32 L48,85 L0,108 L0,55 Z" fill={colors.primary} />
            {/* Awning stripes Left */}
            <path d="M-52,32 L-52,22 L0,45 L0,55 Z" fill={colors.roof} />
            <path d="M-52,27 L-26,39" stroke="white" strokeWidth="3" />
            <path d="M-39,33 L-13,45" stroke="white" strokeWidth="3" />
            {/* Awning stripes Right */}
            <path d="M52,32 L52,22 L0,45 L0,55 Z" fill={colors.accent} />
            <path d="M52,27 L26,39" stroke="white" strokeWidth="3" />
            <path d="M39,33 L13,45" stroke="white" strokeWidth="3" />
            {/* Roof */}
            <path d="M0,10 L-52,22 L0,45 L52,22 Z" fill={colors.roof} />
            {/* Store Window Left */}
            <path d="M-38,48 L-38,72 L-12,84 L-12,60 Z" fill="#87CEEB" opacity="0.9" />
            <path d="M-38,60 L-12,72" stroke="white" strokeWidth="1.5" />
            <path d="M-25,54 L-25,78" stroke="white" strokeWidth="1.5" />
            {/* Store Window Right */}
            <path d="M38,48 L38,72 L12,84 L12,60 Z" fill="#87CEEB" opacity="0.8" />
            <path d="M38,60 L12,72" stroke="white" strokeWidth="1.5" />
            <path d="M25,54 L25,78" stroke="white" strokeWidth="1.5" />
            {/* Door */}
            <path d="M-6,78 L-6,105 L6,105 L6,78 Z" fill={colors.roof} />
            <circle cx="4" cy="92" r="2" fill={colors.accent} />
            {/* Sign */}
            <rect x="-22" y="18" width="44" height="16" rx="3" fill="white" />
            <text x="0" y="30" textAnchor="middle" fontSize="9" fontWeight="bold" fill={colors.roof}>APPS</text>
          </svg>
        )
      
      case "server":
        return (
          <svg viewBox="-55 -50 110 160" className="w-full h-full">
            {/* Shadow */}
            <ellipse cx="0" cy="98" rx="45" ry="16" fill="rgba(0,0,0,0.2)" />
            {/* Base Left */}
            <path d="M-40,45 L-40,92 L0,115 L0,68 Z" fill={colors.secondary} />
            {/* Base Right */}
            <path d="M40,45 L40,92 L0,115 L0,68 Z" fill={colors.primary} />
            {/* Top */}
            <path d="M0,22 L-40,45 L0,68 L40,45 Z" fill={colors.roof} />
            {/* Server rack lines */}
            <path d="M-38,55 L-2,76" stroke={colors.roof} strokeWidth="1" opacity="0.5" />
            <path d="M-38,65 L-2,86" stroke={colors.roof} strokeWidth="1" opacity="0.5" />
            <path d="M-38,75 L-2,96" stroke={colors.roof} strokeWidth="1" opacity="0.5" />
            {/* Server lights Left */}
            <circle cx="-28" cy="58" r="4" fill="#2ECC71">
              <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="-28" cy="70" r="4" fill="#3498DB">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="-28" cy="82" r="4" fill="#2ECC71">
              <animate attributeName="opacity" values="1;0.6;1" dur="2.5s" repeatCount="indefinite" />
            </circle>
            {/* Server lights Right */}
            <circle cx="28" cy="58" r="4" fill="#2ECC71" opacity="0.9">
              <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1.8s" repeatCount="indefinite" />
            </circle>
            <circle cx="28" cy="70" r="4" fill="#E74C3C" opacity="0.9">
              <animate attributeName="opacity" values="0.5;1;0.5" dur="1s" repeatCount="indefinite" />
            </circle>
            <circle cx="28" cy="82" r="4" fill="#2ECC71" opacity="0.9">
              <animate attributeName="opacity" values="0.9;0.5;0.9" dur="2.2s" repeatCount="indefinite" />
            </circle>
            {/* Antenna */}
            <line x1="0" y1="22" x2="0" y2="-8" stroke={colors.roof} strokeWidth="4" />
            <circle cx="0" cy="-12" r="7" fill={colors.accent} />
            {/* Signal waves */}
            <path d="M-12,-20 Q 0,-30 12,-20" fill="none" stroke={colors.accent} strokeWidth="2" opacity="0.6" />
            <path d="M-18,-28 Q 0,-42 18,-28" fill="none" stroke={colors.accent} strokeWidth="2" opacity="0.4" />
            {/* Floating clouds */}
            <ellipse cx="-32" cy="0" rx="16" ry="9" fill="white" opacity="0.95" />
            <ellipse cx="-40" cy="8" rx="8" ry="5" fill="white" opacity="0.8" />
            <ellipse cx="28" cy="8" rx="14" ry="8" fill="white" opacity="0.9" />
            <ellipse cx="-5" cy="-25" rx="18" ry="9" fill="white" opacity="0.85" />
          </svg>
        )
      
      default:
        return null
    }
  }

  return (
    <div
      className="absolute cursor-pointer"
      style={{
        left: `${config.position.x}%`,
        top: `${config.position.y}%`,
        width: '140px',
        height: '140px',
        transform: 'translate(-50%, -50%)',
      }}
      onClick={() => openBuilding(config.id)}
    >
      {/* Building SVG */}
      <div className="w-full h-full">
        {renderBuilding()}
      </div>
      
      {/* Completion indicator */}
      {completed && (
        <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shadow-lg border-2 border-white">
          <CheckCircle2 className="w-5 h-5 text-white" />
        </div>
      )}
      
      {/* Label with dark pill background */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <div 
          className="px-3 py-1.5 rounded-full text-xs font-bold text-white"
          style={{
            background: 'rgba(30, 30, 50, 0.88)',
            backdropFilter: 'blur(4px)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
          }}
        >
          {config.name}
        </div>
      </div>
      
      {/* Icon badge */}
      <div 
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full flex items-center justify-center shadow-md border-2 border-white"
        style={{ background: config.colors.primary }}
      >
        <div className="text-white">{config.icon}</div>
      </div>
    </div>
  )
}

export function CityMap() {
  // S-curve road path connecting 6 buildings
  // Goes: top-left -> top-center -> top-right -> center -> middle-left -> middle-right
  const roadPath = `
    M 5,22 
    Q 25,10 38,15
    Q 55,8 72,22
    Q 85,35 50,45
    Q 20,52 18,58
    Q 15,65 45,62
    Q 60,60 75,58
  `
  
  return (
    <div className="relative w-full h-full min-h-[700px] overflow-hidden">
      {/* Sky */}
      <div className="absolute inset-0 bg-sky-300" />
      
      {/* Grass layer */}
      <div className="absolute bottom-0 left-0 right-0 h-[65%] bg-green-500" />
      
      {/* SVG layer for road, river, and trees */}
      <svg 
        className="absolute inset-0 w-full h-full" 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none"
        style={{ pointerEvents: 'none' }}
      >
        <defs>
          <filter id="roadShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.5" dy="0.5" stdDeviation="0.8" floodOpacity="0.3" />
          </filter>
        </defs>
        
        {/* River winding through */}
        <path 
          d="M -5,35 Q 15,30 30,40 Q 50,52 70,38 Q 90,25 105,35" 
          fill="none" 
          stroke="#4FC3F7" 
          strokeWidth="4"
          opacity="0.7"
        />
        <path 
          d="M -5,35 Q 15,30 30,40 Q 50,52 70,38 Q 90,25 105,35" 
          fill="none" 
          stroke="#81D4FA" 
          strokeWidth="2"
          opacity="0.5"
        />
        
        {/* Main S-curve Road */}
        <path 
          d={roadPath}
          fill="none" 
          stroke="#546E7A" 
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#roadShadow)"
        />
        {/* Road edge lines */}
        <path 
          d={roadPath}
          fill="none" 
          stroke="#37474F" 
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.3"
        />
        {/* Road center dashes */}
        <path 
          d={roadPath}
          fill="none" 
          stroke="#FFF59D" 
          strokeWidth="0.6"
          strokeDasharray="2 1.5"
          strokeLinecap="round"
        />
      </svg>
      

      
      {/* Buildings with absolute positioning */}
      <div className="absolute inset-0 pt-32">
        {buildings.map((building, index) => (
          <IsometricBuilding 
            key={building.id} 
            config={building} 
            index={index}
          />
        ))}
      </div>
      
    </div>
  )
}
