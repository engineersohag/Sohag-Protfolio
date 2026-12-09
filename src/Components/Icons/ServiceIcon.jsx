import {
  HiOutlineGlobeAlt,
  HiOutlineSparkles,
  HiOutlineSquares2X2,
  HiOutlineCpuChip,
  HiOutlineChatBubbleLeftRight,
  HiOutlineArrowPath,
  HiOutlineUserGroup,
  HiOutlineShoppingBag,
  HiOutlineCreditCard,
  HiOutlineWrenchScrewdriver,
  HiOutlineArrowTrendingUp,
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';

const ICONS = {
  website: HiOutlineGlobeAlt,
  redesign: HiOutlineArrowTrendingUp,
  app: HiOutlineSquares2X2,
  ai: HiOutlineCpuChip,
  chat: HiOutlineChatBubbleLeftRight,
  whatsapp: FaWhatsapp,
  workflow: HiOutlineArrowPath,
  crm: HiOutlineUserGroup,
  cart: HiOutlineShoppingBag,
  api: HiOutlineCreditCard,
  maintenance: HiOutlineWrenchScrewdriver,
  sparkles: HiOutlineSparkles,
};

const ServiceIcon = ({ name, className = '' }) => {
  const Icon = ICONS[name] || HiOutlineSparkles;
  return <Icon className={className} aria-hidden="true" />;
};

export default ServiceIcon;
