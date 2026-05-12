import Svg, { Path, Line, Circle } from "react-native-svg";

interface IconProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function SearchIcon({ size = 18, color = "currentColor", strokeWidth = 1.8 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx="11" cy="11" r="8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="21" y1="21" x2="16.65" y2="16.65" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function PlusIcon({ size = 22, color = "currentColor", strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line x1="12" y1="5" x2="12" y2="19" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function ChevronLeftIcon({ size = 20, color = "#ffffff", strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M15 18l-6-6 6-6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function VerticalDotsIcon({ size = 18, color = "currentColor" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Circle cx="12" cy="5" r="1.5" />
      <Circle cx="12" cy="12" r="1.5" />
      <Circle cx="12" cy="19" r="1.5" />
    </Svg>
  );
}

export function NoteIcon({ size = 40, color = "currentColor", strokeWidth = 1.5 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
        stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      />
      <Path d="M14 2v6h6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <Line x1="16" y1="13" x2="8" y2="13" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="16" y1="17" x2="8" y2="17" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1="10" y1="9" x2="8" y2="9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function FlowerIcon({ size = 64, color = "#7C3AED" }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Path d="M32 8 C32 8 28 18 32 24 C36 18 32 8 32 8Z" fill={color} opacity="0.9" />
      <Path d="M32 40 C32 40 28 50 32 56 C36 50 32 40 32 40Z" fill={color} opacity="0.9" />
      <Path d="M8 32 C8 32 18 28 24 32 C18 36 8 32 8 32Z" fill={color} opacity="0.9" />
      <Path d="M40 32 C40 32 50 28 56 32 C50 36 40 32 40 32Z" fill={color} opacity="0.9" />
      <Path d="M14 14 C14 14 21 22 27 21 C26 15 14 14 14 14Z" fill={color} opacity="0.7" />
      <Path d="M50 14 C50 14 43 22 37 21 C38 15 50 14 50 14Z" fill={color} opacity="0.7" />
      <Path d="M14 50 C14 50 21 42 27 43 C26 49 14 50 14 50Z" fill={color} opacity="0.7" />
      <Path d="M50 50 C50 50 43 42 37 43 C38 49 50 50 50 50Z" fill={color} opacity="0.7" />
      <Circle cx="32" cy="32" r="7" fill={color} />
      <Circle cx="32" cy="32" r="4" fill="white" opacity="0.5" />
    </Svg>
  );
}
