import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import {
  faBars,
  faXmark,
  faSun,
  faMoon,
  faArrowRight,
  faEnvelope,
  faPhone,
  faLocationDot,
  faCheck,
  faPalette,
  faPenNib,
  faCode,
  faWandMagicSparkles,
  faBullseye,
  faQuoteLeft,
} from '@fortawesome/free-solid-svg-icons'

type IconProps = { className?: string }

function base(icon: IconDefinition, props: IconProps) {
  return {
    icon,
    className: props.className ?? 'h-5 w-5',
  }
}

export function MenuIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faBars, p)} />
}

export function CloseIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faXmark, p)} />
}

export function SunIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faSun, p)} />
}

export function MoonIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faMoon, p)} />
}

export function ArrowRightIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faArrowRight, p)} />
}

export function ArrowUpRightIcon(p: IconProps) {
  // В бесплатном наборе FA нет простой диагональной стрелки —
  // поворачиваем faArrowRight на -45°.
  return <FontAwesomeIcon {...base(faArrowRight, p)} style={{ transform: 'rotate(-45deg)' }} />
}

export function MailIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faEnvelope, p)} />
}

export function PhoneIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faPhone, p)} />
}

export function PinIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faLocationDot, p)} />
}

export function CheckIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faCheck, p)} />
}

export function QuoteIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faQuoteLeft, p)} />
}

/* Иконки услуг */

export function BrandIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faPalette, p)} />
}

export function DesignIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faPenNib, p)} />
}

export function CodeIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faCode, p)} />
}

export function MotionIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faWandMagicSparkles, p)} />
}

export function StrategyIcon(p: IconProps) {
  return <FontAwesomeIcon {...base(faBullseye, p)} />
}

export const serviceIcons: Record<string, (p: IconProps) => React.JSX.Element> = {
  brand: BrandIcon,
  design: DesignIcon,
  code: CodeIcon,
  motion: MotionIcon,
  strategy: StrategyIcon,
}